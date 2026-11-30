'use server'

import prisma from 'prisma/client'
import { createLog } from '../../log/createLog'
import { requireAccess } from 'lib/auth/guards'
import { getErrorMessage } from 'lib/utils/error.utils'
import { parseInput } from 'lib/utils/validate.utils'
import { updateAuctionItemSchema } from 'lib/schemas/auction.schema'
import type { ActionResult } from 'types/action.types'
import { pusherSuperuser } from 'lib/pusher/pusher.utils'

export const updateAuctionItem = async (id: string, input: unknown): Promise<ActionResult<null>> => {
  const gate = await requireAccess('AUCTIONS')
  if (gate.ok === false) return { success: false, data: null, error: gate.error }

  const parsed = parseInput(updateAuctionItemSchema, input)
  if (parsed.ok === false) return parsed.result

  const {
    auctionId,
    name,
    description,
    sellingFormat,
    startingPrice,
    buyNowPrice,
    totalQuantity,
    requiresShipping,
    shippingCosts,
    photos
  } = parsed.data

  try {
    const item = await prisma.auctionItem.findFirst({
      where: { id, auctionId },
      select: { totalBids: true, sellingFormat: true, auction: { select: { status: true } } }
    })

    if (!item) return { success: false, data: null, error: 'Item not found' }

    if (item.auction.status === 'ENDED') {
      return { success: false, data: null, error: 'This auction has already ended' }
    }

    const isActive = item.auction.status === 'ACTIVE'
    const isAuction = sellingFormat === 'AUCTION'

    // While an auction is live, only the copy can change — prices and format
    // are locked so bidders aren't chasing a moving target. The one exception,
    // repricing an item nobody has bid on, is handled after this update.
    const data = isActive
      ? { name, description: description || null }
      : {
          name,
          description: description || null,
          sellingFormat,
          startingPrice: startingPrice ?? null,
          buyNowPrice: buyNowPrice ?? null,
          totalQuantity: isAuction ? 1 : totalQuantity,
          requiresShipping,
          shippingCosts: shippingCosts ?? null,
          isAuction,
          isFixed: !isAuction,
          ...(item.totalBids === 0 && startingPrice != null
            ? { currentBid: startingPrice, minimumBid: startingPrice, currentPrice: startingPrice }
            : {})
        }

    await prisma.auctionItem.update({ where: { id }, data })

    // A live auction item with no bids yet can still be repriced. The totalBids guard sits in the
    // update itself so a bid landing between the read above and this write can't be repriced under.
    let priceUpdated = false
    if (isActive && item.sellingFormat === 'AUCTION' && item.totalBids === 0 && startingPrice != null) {
      const { count } = await prisma.auctionItem.updateMany({
        where: { id, totalBids: 0 },
        data: { startingPrice, currentBid: startingPrice, minimumBid: startingPrice, currentPrice: startingPrice }
      })
      if (count === 0) {
        return { success: false, data: null, error: 'A bid came in before the price saved, so the price is now locked' }
      }
      priceUpdated = true
    }

    if (photos.length) {
      const [last, existingCount] = await Promise.all([
        prisma.auctionItemPhoto.findFirst({
          where: { itemId: id },
          orderBy: { sortOrder: 'desc' },
          select: { sortOrder: true }
        }),
        prisma.auctionItemPhoto.count({ where: { itemId: id } })
      ])

      await prisma.auctionItemPhoto.createMany({
        data: photos.map((url, i) => ({
          itemId: id,
          url,
          isPrimary: existingCount === 0 && i === 0,
          sortOrder: (last?.sortOrder ?? -1) + 1 + i
        }))
      })
    }

    await createLog('info', 'Auction item updated', {
      auctionItemId: id,
      auctionId,
      name,
      updatedBy: gate.userId
    })

    // The edit is already saved, so a feed failure is logged instead of surfacing as a failed update
    await pusherSuperuser('auction-item-updated', {
      auctionItemId: id,
      auctionId,
      name,
      updatedBy: gate.userId,
      // Flags a live edit, where only name, description and (with no bids) starting price could have changed
      duringLiveAuction: isActive,
      priceUpdated,
      photosAdded: photos.length
    }).catch((error) =>
      createLog('error', 'Failed to push auction-item-updated to super feed', { auctionItemId: id, error: getErrorMessage(error) })
    )

    return { success: true, data: null }
  } catch (error) {
    await createLog('error', 'Failed to update auction item', {
      auctionItemId: id,
      error: getErrorMessage(error)
    })
    return { success: false, data: null, error: 'Failed to update auction item' }
  }
}
