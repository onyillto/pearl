import { createApp, createSSRApp } from 'vue'
import { createWebHistory } from 'vue-router'
import '@fontsource-variable/dm-sans'
import '@fontsource/cormorant-garamond/latin-600.css'
import './assets/main.css'
import App from './App.vue'
import { updateHead } from './lib/head'
import { reveal } from './lib/reveal'
import { createAppRouter } from './router'

// The build writes each page as finished HTML and notes its path. When that matches, Vue takes over
// the existing page. Otherwise (in development, or on the not-found page) it draws the page itself.
const root = document.querySelector('#app')
const path = window.location.pathname.replace(/(.)\/$/, '$1')
const app = (root.dataset.path === path ? createSSRApp : createApp)(App)

const router = createAppRouter(createWebHistory(import.meta.env.BASE_URL))
router.afterEach(updateHead)
app.directive('reveal', reveal).use(router)
router.isReady().then(() => app.mount(root))
