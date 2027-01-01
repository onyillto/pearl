// One page per city for property and one for shortlets, so people searching by location land somewhere useful.
import { services } from './services'
import { site } from './site'

const service = (slug) => services.find((item) => item.slug === slug)
const photos = { property: { Lagos: '62', Abuja: '52' }, shortlet: { Lagos: '44', Abuja: '12' } }

const kinds = [
  {
    category: 'property',
    slug: 'property-in',
    intent: 'Rent',
    service: service('real-estate'),
    label: (city) => `Property in ${city}`,
    title: (city) => `Property in ${city}: Apartments and Homes to Rent or Buy`,
    intro: (city) =>
      `Looking for an apartment or home to rent or buy in ${city}? Tell Pearl the area, budget and type of space you want, and our team will help you look.`,
    faqs: (city) => [
      { question: 'Can I see a property before I decide?', answer: 'Yes. Ask for an inspection and tell us the date you prefer. It is booked once our team confirms it.' },
      { question: `I own a property in ${city}. Can Pearl help me let or sell it?`, answer: 'We welcome landlords, developers and other owners. Send us the details through the List Your Property page. We only publish a property once we have written permission to market it.' },
    ],
  },
  {
    category: 'shortlet',
    slug: 'shortlets-in',
    intent: 'Book a shortlet',
    service: service('shortlet-apartments'),
    label: (city) => `Shortlets in ${city}`,
    title: (city) => `Shortlets in ${city}: Short-Stay Apartments`,
    intro: (city) =>
      `Planning a short stay in ${city}? Send Pearl your dates, preferred area, number of guests and budget, and our team will help you find a comfortable apartment.`,
    faqs: (city) => [
      { question: `I own a shortlet in ${city}. Can Pearl market it?`, answer: 'We welcome shortlet owners. Send us the details through the List Your Property page. We only publish a shortlet once we have written permission to market it.' },
    ],
  },
]

export const cityPages = site.locations.flatMap((city) =>
  kinds.map((kind) => ({
    city,
    category: kind.category,
    intent: kind.intent,
    service: kind.service,
    path: `/${kind.slug}-${city.toLowerCase()}`,
    photo: photos[kind.category][city] ?? kind.service.photo,
    label: kind.label(city),
    title: kind.title(city),
    intro: kind.intro(city),
    faqs: [
      {
        question: `Which parts of ${city} can you help with?`,
        answer: 'Tell us the neighbourhood you want, or a place you need to be near. Our team will let you know what they can help you find there.',
      },
      ...kind.faqs(city),
      ...kind.service.faqs,
    ],
  })),
)
