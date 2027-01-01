// Titles, descriptions and the business details search engines read, worked out from the current page.
import { site } from '@/data/site'
import { findListing, formatPrice } from '@/lib/listings'

// Listing pages take their title and description from the listing itself.
function pageMeta({ meta, params }) {
  if (!meta.category) return meta
  const listing = findListing(meta.category, params.slug)
  if (!listing) return { title: 'Listing not found', noindex: true }
  const price = [formatPrice(listing), listing.price != null && listing.period].filter(Boolean).join(' ')
  return {
    title: `${listing.title} in ${listing.neighbourhood}, ${listing.city}`,
    description: `${listing.title} in ${listing.neighbourhood}, ${listing.city}. ${price}.`,
    noindex: !['available', 'pending'].includes(listing.status),
    image: listing.images?.[0]?.src,
    listing,
  }
}

const organisation = () => ({
  '@type': 'Organization',
  '@id': `${site.url}/#pearl`,
  name: site.name,
  url: `${site.url}/`,
  logo: `${site.url}/icon.png`,
  description: site.description,
  telephone: `+${site.phoneIntl}`,
  ...(site.email && { email: site.email }),
  areaServed: site.locations.map((name) => ({ '@type': 'City', name })),
  sameAs: site.instagram.map((handle) => `https://www.instagram.com/${handle}/`),
})

const listingData = (listing, url) => ({
  '@type': 'RealEstateListing',
  name: listing.title,
  url,
  description: listing.description,
  datePosted: listing.publishedAt,
  image: listing.images?.map((image) => `${site.url}${image.src}`),
  ...(listing.price != null && { offers: { '@type': 'Offer', price: listing.price, priceCurrency: 'NGN' } }),
})

export function pageHead(route) {
  const { title, description, noindex, image, listing } = pageMeta(route)
  const path = route.path === '/' ? '/' : route.path.replace(/\/$/, '')
  const url = site.url && `${site.url}${path}`
  return {
    title: title ? `${title} | ${site.name}` : site.name,
    description: description ?? site.description,
    robots: noindex ? 'noindex' : 'index, follow',
    path,
    url,
    image: `${site.url}${image ?? '/share.jpg'}`,
    data: site.url && !noindex && [path === '/' && organisation(), listing && listingData(listing, url)].filter(Boolean),
  }
}

/** Keeps the head correct as people move between pages. */
export function updateHead(route) {
  const head = pageHead(route)
  document.title = head.title
  document.querySelector('meta[name="description"]').content = head.description
  document.querySelector('meta[name="robots"]').content = head.robots
  const canonical = document.querySelector('link[rel="canonical"]')
  if (canonical) canonical.href = head.url
}
