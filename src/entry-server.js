// Used only by the build, to write every page as finished HTML. See scripts/prerender.mjs.
import { createSSRApp } from 'vue'
import { createMemoryHistory } from 'vue-router'
import { renderToString } from 'vue/server-renderer'
import App from './App.vue'
import { pageHead } from './lib/head'
import { listingPath, publicListings } from './lib/listings'
import { reveal } from './lib/reveal'
import { createAppRouter } from './router'

export { site } from './data/site'

export const paths = () => [
  ...createAppRouter(createMemoryHistory())
    .getRoutes()
    .map((route) => route.path)
    .filter((path) => !path.includes(':')),
  ...publicListings.map(listingPath),
]

export async function render(path) {
  const router = createAppRouter(createMemoryHistory())
  const app = createSSRApp(App).directive('reveal', reveal).use(router)
  await router.push(path)
  await router.isReady()
  return { html: await renderToString(app), head: pageHead(router.currentRoute.value) }
}
