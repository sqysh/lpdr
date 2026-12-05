import { HomeClient } from './HomeClient'
import { getDachshundsByStatus } from 'lib/actions/_rescue-groups/getDachshundsByStatus'
import { getLiveWelcomeWieners } from 'lib/actions/public/welcome-wiener/getLiveWelcomeWieners'
import { getNavAuction } from 'lib/actions/public/auction/getNavAuction'
import { isMemorialsEnabled } from 'lib/actions/public/memorial/isMemorialsEnabled'

export default async function HomePage() {
  const [dachshunds, welcomeWieners, navAuction, memorialsEnabled] = await Promise.all([
    getDachshundsByStatus({ status: 'Available', pageLimit: 250, currentPage: 1, source: 'home' }),
    getLiveWelcomeWieners(),
    getNavAuction(),
    isMemorialsEnabled()
  ])

  // Live, or upcoming once the crew has made it public. Anything else is not news.
  const auction =
    navAuction && (navAuction.status === 'ACTIVE' || (navAuction.status === 'DRAFT' && navAuction.isPubliclyVisible)) ? navAuction : null

  // The carousel only shows a name, age, color and first photo. The full RescueGroups record is ~22 KB a dog
  // (description HTML, related records), all of which would otherwise ship to the browser in the page payload
  const dogs = (dachshunds.data?.data ?? []).map((dog) => ({
    id: dog.id,
    attributes: {
      name: dog.attributes?.name,
      ageString: dog.attributes?.ageString,
      colorDetails: dog.attributes?.colorDetails,
      photos: dog.attributes?.photos?.slice(0, 1) ?? []
    }
  }))

  return <HomeClient dachshunds={dogs} welcomeWieners={welcomeWieners} auction={auction} memorialsEnabled={memorialsEnabled} />
}
