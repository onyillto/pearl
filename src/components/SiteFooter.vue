<script setup>
import { cityPages } from '@/data/cities'
import { services } from '@/data/services'
import { navigation, site, whatsappLink } from '@/data/site'
import BrandLogo from './BrandLogo.vue'

const year = new Date().getFullYear()
const link = 'inline-block py-1.5 hover:text-gold'
</script>

<template>
  <footer class="theme-dark border-t border-gold bg-ink text-sm !text-muted">
    <div class="shell grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1.3fr_1.3fr]">
      <div class="max-w-sm">
        <BrandLogo />
        <p class="mt-5 font-display text-xl text-white">{{ site.tagline }}</p>
        <p class="mt-3 leading-relaxed">{{ site.description }}</p>
      </div>

      <nav aria-label="Footer">
        <h2 class="text-xl">Explore</h2>
        <ul class="mt-3">
          <li v-for="item in navigation" :key="item.to">
            <RouterLink :to="item.to" :class="link">{{ item.label }}</RouterLink>
          </li>
          <li><RouterLink to="/list-your-property" :class="link">List Your Property</RouterLink></li>
        </ul>
      </nav>

      <nav aria-label="Services">
        <h2 class="text-xl">Services</h2>
        <ul class="mt-3">
          <li v-for="service in services" :key="service.slug">
            <RouterLink :to="`/services/${service.slug}`" :class="link">{{ service.title }}</RouterLink>
          </li>
        </ul>
      </nav>

      <div>
        <h2 class="text-xl">Contact</h2>
        <ul class="mt-3">
          <li><a :href="`tel:+${site.phoneIntl}`" :class="link">Call {{ site.phone }}</a></li>
          <li><a :href="whatsappLink()" target="_blank" rel="noopener" :class="link">Chat on WhatsApp</a></li>
          <li v-if="site.email"><a :href="`mailto:${site.email}`" :class="link">{{ site.email }}</a></li>
          <li v-for="handle in site.instagram" :key="handle">
            <a :href="`https://www.instagram.com/${handle}/`" target="_blank" rel="noopener" :aria-label="`@${handle} on Instagram`" :class="link">@{{ handle }}</a>
          </li>
        </ul>
      </div>
    </div>

    <nav aria-label="Locations" class="shell pb-10">
      <ul class="flex flex-wrap gap-x-7 border-t border-line pt-5">
        <li v-for="page in cityPages" :key="page.path"><RouterLink :to="page.path" :class="link">{{ page.label }}</RouterLink></li>
      </ul>
    </nav>

    <div class="border-t border-line">
      <div class="shell flex flex-wrap items-center justify-between gap-x-6 gap-y-2 pt-5 pb-24">
        <p>© {{ year }} {{ site.name }}</p>
        <div class="flex gap-6">
          <RouterLink to="/privacy" :class="link">Privacy Policy</RouterLink>
          <RouterLink to="/terms" :class="link">Terms</RouterLink>
        </div>
      </div>
    </div>
  </footer>
</template>
