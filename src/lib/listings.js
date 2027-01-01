import { listings } from '@/data/listings'

export const statuses = {
  available: 'Available',
  pending: 'Under offer',
  let: 'Let',
  sold: 'Sold',
  unavailable: 'Unavailable',
}

export const intents = { rent: 'For rent', sale: 'For sale', shortlet: 'Shortlet' }

export const sorts = [
  { value: 'newest', label: 'Newest listings' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
]

export const pageSize = 9

// Imported only in development, so the demo file never reaches a production build.
const demo = import.meta.env.DEV ? (await import('@/data/demoListings')).demoListings : []
const source = [...listings, ...demo]

export const publicListings = source
  .filter((item) => item.marketingApproved === true && Object.hasOwn(statuses, item.status))
  .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))

export const findListing = (category, slug) =>
  publicListings.find((item) => item.category === category && item.slug === slug)

export const basePath = (category) => (category === 'shortlet' ? '/shortlets' : '/properties')
export const listingPath = (item) => `${basePath(item.category)}/${item.slug}`

export const formatNaira = (amount) => `NGN ${amount.toLocaleString('en-NG')}`
export const formatPrice = (item) => (item.price == null ? 'Price on request' : formatNaira(item.price))

const count = (number, word) => `${number} ${word}${number === 1 ? '' : 's'}`

/** Key details as { icon, text }, leaving out any that are not set. */
export const specItems = (item) =>
  [
    { icon: 'guests', text: item.guests && `Up to ${count(item.guests, 'guest')}` },
    { icon: 'bedrooms', text: item.bedrooms && count(item.bedrooms, 'bedroom') },
    { icon: 'bathrooms', text: item.bathrooms && count(item.bathrooms, 'bathroom') },
    { icon: 'bathrooms', text: item.toilets && count(item.toilets, 'toilet') },
    { icon: 'parking', text: item.parking && count(item.parking, 'parking space') },
    { icon: 'size', text: item.size },
  ].filter((spec) => spec.text)

export const specs = (item) => specItems(item).map((spec) => spec.text)

/** Distinct values of a field, for filter options that always match real listings. */
export const distinct = (items, field) =>
  [...new Set(items.flatMap((item) => item[field] ?? []))].filter(Boolean).sort()

const byPrice = (direction) => (a, b) => {
  if (a.price == null || b.price == null) return (a.price == null) - (b.price == null)
  return (a.price - b.price) * direction
}

/** Filters are strings from the page address. Unset or invalid filters are ignored. */
export function filterListings(items, filters) {
  const number = (key) => Math.max(0, Number(filters[key]) || 0)
  const status = filters.status === 'any' || Object.hasOwn(statuses, filters.status) ? filters.status : 'available'
  const [min, max] = [number('min'), number('max')]

  const result = items.filter(
    (item) =>
      (status === 'any' || item.status === status) &&
      ['intent', 'city', 'neighbourhood', 'type'].every((key) => !filters[key] || item[key] === filters[key]) &&
      (!filters.amenity || item.amenities?.includes(filters.amenity)) &&
      ['bedrooms', 'bathrooms', 'guests'].every((key) => !number(key) || (item[key] ?? 0) >= number(key)) &&
      (!min || (item.price != null && item.price >= min)) &&
      (!max || (item.price != null && item.price <= max)),
  )
  if (filters.sort === 'price-asc') result.sort(byPrice(1))
  if (filters.sort === 'price-desc') result.sort(byPrice(-1))
  return result
}

export const similarListings = (listing) =>
  publicListings
    .filter((item) => item !== listing && item.intent === listing.intent && item.status === 'available')
    .sort((a, b) => (b.city === listing.city) - (a.city === listing.city))
    .slice(0, 3)
