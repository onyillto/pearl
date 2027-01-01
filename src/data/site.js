// Company details used across the site. Edit them here, not in components.
export const site = {
  name: 'Pearl Apartments & Suites',
  url: '', // The live address, such as https://example.com with no slash at the end. The sitemap and share links need it.
  googleVerification: '', // The code from Google Search Console's "HTML tag" option.
  tagline: 'Your Comfort Is Our First Priority.',
  description:
    'Pearl Apartments & Suites is a property and hospitality services company operating across real estate, shortlet accommodation, property management support and interior design, with a focus on Lagos and Abuja.',
  phone: '08130650148',
  phoneIntl: '2348130650148',
  email: '', // Hidden on the site until the official address is supplied.
  instagram: ['pearlsuites_shortlet', 'pearlsuites_realty'],
  locations: ['Lagos', 'Abuja'],
}

export const navigation = [
  { label: 'Home', to: '/' },
  { label: 'Properties', to: '/properties' },
  { label: 'Shortlets', to: '/shortlets' },
  { label: 'Our Services', to: '/services' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export const values = [
  { title: 'Professional service', text: 'Organised information and a clear process from first message to next step.' },
  { title: 'Transparent communication', text: 'Plain answers about the property, its costs and whether it is available.' },
  { title: 'Attention to detail', text: 'Properties presented with care and described accurately.' },
  { title: 'Convenience', text: 'Property, accommodation and interiors support through one company.' },
]

export const whatsappLink = (message = 'Hello Pearl, I would like to make an enquiry.') =>
  `https://wa.me/${site.phoneIntl}?text=${encodeURIComponent(message)}`
