// Fake listings for local development. They are left out of production builds.
// The photos are real interiors, but the details around them are made up.
import { photo } from './photos'

const photoSets = [
  ['02', '06', '12'],
  ['62', '64', '65'],
  ['49', '52', '54'],
  ['42', '44', '47'],
  ['16', '22', '15'],
  ['23', '29', '32'],
  ['33', '39', '35'],
]

const make = (number, values) => {
  const id = String(number).padStart(2, '0')
  return {
    reference: `DEMO-${id}`,
    slug: `demo-${id}`,
    demo: true,
    category: 'property',
    intent: 'rent',
    type: 'Apartment',
    city: 'Lagos',
    neighbourhood: 'Demo Area A',
    period: 'per annum',
    status: 'available',
    marketingApproved: true,
    featured: false,
    publishedAt: `2026-12-${id}`,
    bedrooms: 2,
    bathrooms: 2,
    parking: 1,
    description: 'This is sample text for testing the page layout. It does not describe a real property.',
    features: ['Sample feature one', 'Sample feature two'],
    amenities: ['Sample amenity A', 'Sample amenity B'],
    fees: [],
    images: photoSets[number % photoSets.length].map(photo),
    ...values,
    title: `Demo: ${values.title}`,
  }
}

const shortlet = (number, values) =>
  make(number, { category: 'shortlet', intent: 'shortlet', period: 'per night', guests: 2, ...values })

export const demoListings = [
  make(1, { title: 'two-bedroom apartment', price: 1111111, fees: [{ label: 'Agency fee', amount: 111111 }, { label: 'Caution deposit', amount: 222222 }], locationNote: 'Sample location note for layout testing.' }),
  make(2, { title: 'three-bedroom house for sale', intent: 'sale', period: '', type: 'House', price: 22222222, bedrooms: 3, bathrooms: 3, city: 'Abuja', neighbourhood: 'Demo Area B', featured: true }),
  make(3, { title: 'apartment with price on request', intent: 'sale', period: '', price: null, size: '333 sqm (demo)' }),
  make(4, { title: 'one-bedroom apartment under offer', price: 444444, bedrooms: 1, bathrooms: 1, status: 'pending' }),
  make(5, { title: 'apartment already let', price: 555555, status: 'let' }),
  make(6, { title: 'apartment number 6', price: 666666, featured: true, city: 'Abuja', neighbourhood: 'Demo Area B' }),
  make(7, { title: 'apartment number 7', price: 777777 }),
  ...[8, 9, 10, 11, 12].map((n) => make(n, { featured: n === 10, title: `apartment number ${n}`, price: n * 111111, neighbourhood: 'Demo Area C' })),
  make(13, { title: 'not approved, must never appear', price: 1313131, marketingApproved: false }),
  shortlet(14, { title: 'one-bedroom shortlet', price: 14141, bedrooms: 1, bathrooms: 1, featured: true }),
  shortlet(15, { title: 'three-bedroom shortlet', price: 55555, featured: true, bedrooms: 3, guests: 6, city: 'Abuja', neighbourhood: 'Demo Area B', amenities: ['Sample amenity B', 'Sample amenity C'] }),
  shortlet(16, { title: 'unavailable shortlet', price: 16161, status: 'unavailable' }),
]
