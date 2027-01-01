// Every listing shown on the site. Edit this file and redeploy to change one.
//
// Everything in this file is PUBLIC, even if the page does not show it. Never add
// drafts, owner names, owner contacts, exact private addresses or agreement notes.
//
// A listing appears only when `marketingApproved` is true, meaning Pearl holds
// written permission to market it, and `status` is one of the values below.
//
// {
//   reference: 'PRL-001',            // unique
//   slug: 'two-bedroom-flat-yaba',   // unique, used in the page address
//   category: 'property',            // property | shortlet
//   intent: 'rent',                  // rent | sale | shortlet
//   title: '', type: 'Apartment', city: 'Lagos', neighbourhood: '',
//   price: 1000000,                  // naira, or null for "Price on request"
//   period: 'per annum',             // leave '' for sales. Use one period for all
//                                    // rentals so price filters compare like with like.
//   status: 'available',             // available | pending | let | sold | unavailable
//   marketingApproved: true,
//   pearlOperated: false,            // true only if Pearl owns or operates it
//   featured: false,                 // show on the homepage
//   publishedAt: '2027-01-31',
//   bedrooms: 2, bathrooms: 2, toilets: 3, parking: 1, guests: null, size: '',
//   description: '', features: [], amenities: [],
//   fees: [{ label: 'Agency fee', amount: 100000 }],  // confirmed fees only
//   locationNote: '',                // accurate, authorised information only
//   images: [{ src: '/listings/PRL-001/living-room.jpg', alt: 'Living room with ...' }],
// }
export const listings = []
