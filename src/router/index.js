import { createRouter } from 'vue-router'
import { cityPages } from '@/data/cities'
import { services } from '@/data/services'
import { site } from '@/data/site'
import { basePath } from '@/lib/listings'
import HomeView from '@/views/HomeView.vue'

const PageView = () => import('@/views/PageView.vue')

// Pages not built yet share PageView, which shows this title, intro and action.
const page = (path, title, intro, action, meta) => ({
  path,
  component: PageView,
  props: { title, intro, action },
  meta: { title, description: intro, ...meta },
})

const catalogue = (category, title, description) => [
  {
    path: basePath(category),
    component: () => import('@/views/CatalogueView.vue'),
    props: { category },
    meta: { title, description },
  },
  {
    path: `${basePath(category)}/:slug`,
    component: () => import('@/views/ListingView.vue'),
    props: (route) => ({ category, slug: route.params.slug }),
    meta: { category },
  },
]

const routes = [
  {
    path: '/',
    component: HomeView,
    meta: {
      title: 'Property and Shortlets in Lagos and Abuja',
      description: 'Find apartments, homes and shortlets in Lagos and Abuja with Pearl Apartments & Suites. Tell us the area and budget you want and we will help you look.',
    },
  },
  ...cityPages.map((page) => ({
    path: page.path,
    component: () => import('@/views/CityView.vue'),
    props: { page },
    meta: { title: page.title, description: page.intro },
  })),
  ...catalogue('property', 'Property to Rent or Buy in Lagos and Abuja', 'Browse apartments, homes and other property to rent or buy with Pearl Apartments & Suites.'),
  ...catalogue('shortlet', 'Shortlet Apartments in Lagos and Abuja', 'Browse short-stay accommodation in Lagos and Abuja and send an enquiry to Pearl Apartments & Suites.'),
  {
    path: '/services',
    component: () => import('@/views/ServicesView.vue'),
    meta: {
      title: 'Our Services',
      description: 'Shortlets, real estate, property management support and interior design from Pearl Apartments & Suites.',
    },
  },
  ...services.map((service) => ({
    path: `/services/${service.slug}`,
    component: () => import('@/views/ServiceDetailView.vue'),
    props: { service },
    meta: { title: service.title, description: service.summary },
  })),
  {
    path: '/gallery',
    component: () => import('@/views/GalleryView.vue'),
    meta: {
      title: 'Gallery',
      description: 'Interior photos from Pearl Apartments & Suites: living rooms, dining areas, a bedroom, a games room and a kitchen.',
    },
  },
  {
    path: '/about',
    component: () => import('@/views/AboutView.vue'),
    meta: { title: 'About Us', description: site.description },
  },
  {
    path: '/list-your-property',
    component: () => import('@/views/ListPropertyView.vue'),
    meta: {
      title: 'List Your Property',
      description: 'Partner with Pearl Apartments & Suites to market your property or shortlet to prospective clients.',
    },
  },
  {
    path: '/contact',
    component: () => import('@/views/ContactView.vue'),
    meta: {
      title: 'Contact',
      description: 'Message or call Pearl about a property, a shortlet or any of our services in Lagos and Abuja.',
    },
  },
  // Left out of search until their real text is written.
  page('/privacy', 'Privacy Policy', 'Our privacy policy is being prepared. Contact us with any question about your information.', undefined, { noindex: true }),
  page('/terms', 'Terms', 'Our terms are being prepared. Contact us with any question about using this site.', undefined, { noindex: true }),
  {
    ...page('/:pathMatch(.*)*', 'Page not found', 'We could not find that page. Use the menu to keep browsing, or contact us for help.'),
    meta: { title: 'Page not found', noindex: true },
  },
]

export const createAppRouter = (history) =>
  createRouter({
    history,
    routes,
    scrollBehavior(to, from, saved) {
      if (saved) return saved
      if (to.hash) return { el: to.hash, top: 100 }
      // Changing a filter should not move the page.
      if (to.path === from.path) return false
      return { top: 0 }
    },
  })
