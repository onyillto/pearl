// Content for the service cards, the services overview and each service page.
const ownership = {
  question: 'Does Pearl own the properties it lists?',
  answer:
    'Most properties are marketed on behalf of third-party owners and providers. Ask us about the arrangement for any property you are considering.',
}

export const services = [
  {
    slug: 'shortlet-apartments',
    photo: '12',
    title: 'Shortlet Apartments',
    summary: 'Help finding a comfortable short stay, from first recommendation to booking assistance.',
    intro: 'Pearl can help you find a short stay that suits your dates, your area and the people travelling with you.',
    scope: ['Shortlet sourcing', 'Accommodation recommendations', 'Booking assistance', 'Guest enquiry coordination', 'Shortlet marketing for owners'],
    audience: 'Business travellers, families and individuals who need short-stay accommodation, and owners who want their shortlet marketed.',
    steps: ['Send your dates, preferred area, number of guests and budget.', 'Review the accommodation Pearl recommends.', 'Get help with the booking once you have chosen.'],
    faqs: [
      { question: 'Can I book instantly on this website?', answer: 'No. Send an enquiry and our team will check the details with you. A stay is not booked until it has been confirmed.' },
      ownership,
    ],
    action: 'Enquire about a shortlet',
    browse: { label: 'Explore Shortlets', to: '/shortlets' },
  },
  {
    slug: 'real-estate',
    photo: '63',
    title: 'Real Estate',
    summary: 'Support with renting, buying, selling or leasing residential property.',
    intro: 'Pearl connects people looking for a home with owners who have one to let or sell, and helps both sides move forward.',
    scope: ['Residential sales', 'Residential leasing', 'Property sourcing', 'Inspection coordination', 'Property marketing', 'Owner and tenant connections'],
    audience: 'Individuals and families looking to rent or buy, property owners, and investors, developers and organisations seeking opportunities.',
    steps: ['Tell us whether you want to rent, buy, let or sell, and where.', 'Discuss suitable properties, or how yours should be marketed.', 'Arrange inspections with our team.'],
    faqs: [
      { question: 'How do I arrange an inspection?', answer: 'Tell us which property you want to see and the date you prefer. The inspection is booked once our team confirms it.' },
      ownership,
    ],
    action: 'Enquire about real estate',
    browse: { label: 'Browse Properties', to: '/properties' },
  },
  {
    slug: 'property-management',
    photo: '27',
    title: 'Property Management',
    summary: 'Practical support for landlords, from marketing to tenant sourcing and coordination.',
    intro: 'Pearl supports landlords with the day-to-day work of finding tenants, coordinating visits and staying informed.',
    scope: ['Property marketing', 'Tenant sourcing', 'Occupancy coordination', 'Inspection coordination', 'Landlord communication'],
    audience: 'Landlords and property owners who need marketing, tenant sourcing or management support.',
    steps: ['Tell us about the property and where it is.', 'Agree which kinds of support you need.', 'Work with Pearl on the support agreed.'],
    faqs: [
      { question: 'What will Pearl be responsible for?', answer: 'That depends on what is agreed for your property. Tell us what you need and we will discuss which support fits.' },
    ],
    action: 'Discuss Your Property',
  },
  {
    slug: 'interior-design',
    photo: '10',
    title: 'Interior Design',
    summary: 'Planning, styling and furnishing for homes and shortlets.',
    intro: 'Pearl helps you plan, furnish and style a space so that it works well and feels comfortable.',
    scope: ['Consultation', 'Space planning', 'Styling', 'Furnishing sourcing', 'Procurement assistance', 'Shortlet setup'],
    audience: 'Homeowners and hospitality operators who need design, furnishing or setup support.',
    steps: ['Describe the space and how you want to use it.', 'Discuss layout, style and furnishing in a consultation.', 'Get help sourcing and setting up what you choose.'],
    faqs: [
      { question: 'Can Pearl help prepare a property for shortlet guests?', answer: 'Yes. Shortlet setup is part of this service, along with furnishing sourcing and styling.' },
    ],
    action: 'Request a Consultation',
  },
]
