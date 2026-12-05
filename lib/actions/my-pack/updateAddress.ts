'use server'

import prisma from 'prisma/client'
import { createLog } from '../log/createLog'
import { requireAuth } from 'lib/auth/guards'
import { getErrorMessage } from 'lib/utils/error.utils'
import { parseInput } from 'lib/utils/validate.utils'
import { pusherSuperuser } from 'lib/pusher/pusher.utils'
import { addressSchema, type UpdateAddressValues } from 'lib/schemas/address.schema'
import { sendAdminShippingNotice } from 'lib/email/sendAdminShippingNotice'
import type { ActionResult } from 'types/action.types'

// A winner marked paid for Venmo or a check before they had an address on file has an auction order
// with nowhere to ship. The address they save now fills it in, and the rescue gets the shipping notice
// it missed. Best effort: the address is saved either way
async function fillUnaddressedAuctionOrders(userId: string, address: UpdateAddressValues) {
  try {
    const where = {
      userId,
      type: 'AUCTION_PURCHASE' as const,
      isPhysical: true,
      shippingStatus: 'PENDING_FULFILLMENT' as const,
      addressLine1: null
    }
    const orders = await prisma.order.findMany({ where, select: { id: true } })
    if (orders.length === 0) return

    const ids = orders.map((o) => o.id)
    await prisma.order.updateMany({
      where: { ...where, id: { in: ids } },
      data: {
        addressLine1: address.addressLine1,
        addressLine2: address.addressLine2,
        city: address.city,
        state: address.state,
        zipPostalCode: address.zipPostalCode,
        country: address.country
      }
    })

    const filled = await prisma.order.findMany({ where: { id: { in: ids } }, include: { items: true } })
    for (const order of filled) await sendAdminShippingNotice(order)

    await createLog('info', 'Shipping address added to paid auction orders', { userId, orderIds: ids })
  } catch (error) {
    await createLog('error', 'Failed to add shipping address to auction orders', { userId, error: getErrorMessage(error) })
  }
}

export const updateAddress = async (input: unknown): Promise<ActionResult<null>> => {
  const gate = await requireAuth()
  if (gate.ok === false) return { success: false, error: gate.error, data: null }

  const parsed = parseInput(addressSchema, input)
  if (parsed.ok === false) return parsed.result

  const data = parsed.data

  try {
    const existing = await prisma.address.findUnique({ where: { userId: gate.userId }, select: { id: true } })

    await prisma.address.upsert({
      where: { userId: gate.userId },
      update: data,
      create: { ...data, userId: gate.userId }
    })

    await fillUnaddressedAuctionOrders(gate.userId, data)

    // Someone adding an address for the first time is usually about to buy something, so it is
    // worth seeing in the feed. The address itself stays out of it: the city is enough to know
    // who this is without putting a supporter's home on a screen.
    await pusherSuperuser('address-updated', {
      userId: gate.userId,
      email: gate.email ?? null,
      isFirstAddress: !existing,
      city: data.city,
      state: data.state
    }).catch((error) =>
      createLog('warn', 'Pusher superuser trigger failed', {
        event: 'address-updated',
        userId: gate.userId,
        error: getErrorMessage(error)
      })
    )

    return { success: true, data: null }
  } catch (error) {
    await createLog('error', 'Failed to update address', {
      location: ['updateAddress.ts'],
      userId: gate.userId,
      error: getErrorMessage(error)
    })

    return { success: false, error: 'Failed to update address. Please try again.', data: null }
  }
}
