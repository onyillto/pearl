<script setup>
import AppIcon from '@/components/AppIcon.vue'
import ContactForm from '@/components/ContactForm.vue'
import SitePhoto from '@/components/SitePhoto.vue'
import WhatsappIcon from '@/components/WhatsappIcon.vue'
import { site, whatsappLink } from '@/data/site'

const contacts = [
  { icon: 'phone', label: 'Call', value: site.phone, href: `tel:+${site.phoneIntl}` },
  { icon: 'whatsapp', label: 'WhatsApp', value: 'Start a chat', href: whatsappLink() },
  ...(site.email ? [{ icon: 'mail', label: 'Email', value: site.email, href: `mailto:${site.email}` }] : []),
  ...site.instagram.map((handle) => ({ icon: 'instagram', label: 'Instagram', value: `@${handle}`, href: `https://www.instagram.com/${handle}/` })),
]
</script>

<template>
  <div class="shell grid gap-6 pt-8 pb-16 md:pt-12 md:pb-24 lg:grid-cols-2">
    <div class="theme-dark relative isolate flex min-h-[40rem] flex-col justify-end overflow-hidden rounded-[1.75rem] p-5 md:p-10">
      <SitePhoto id="39" eager class="absolute inset-0 -z-20 size-full" />
      <div class="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/85 via-65% to-ink/50 md:via-ink/75 md:via-55% md:to-ink/10" />
      <h1 class="text-6xl leading-[0.95] text-white md:text-7xl">Contact Pearl</h1>
      <p class="mt-4 max-w-md text-lg leading-relaxed text-white/90">
        Ask about a property, a shortlet or any of our services in {{ site.locations.join(' and ') }}.
      </p>
      <ul class="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        <li v-for="item in contacts" :key="item.href">
          <a
            :href="item.href"
            :target="item.href.startsWith('http') ? '_blank' : undefined"
            :rel="item.href.startsWith('http') ? 'noopener' : undefined"
            class="group flex h-full items-center gap-3 rounded-2xl border border-white/20 bg-ink/80 p-3.5 transition-colors hover:border-gold"
          >
            <span class="flex size-11 shrink-0 items-center justify-center rounded-full bg-gold text-ink">
              <WhatsappIcon v-if="item.icon === 'whatsapp'" class="size-5" />
              <AppIcon v-else :name="item.icon" class="size-5" />
            </span>
            <span class="min-w-0">
              <span class="block text-sm text-white/80">{{ item.label }}</span>
              <span class="block text-sm font-medium break-words text-white">{{ item.value }}</span>
            </span>
          </a>
        </li>
      </ul>
    </div>
    <div class="rounded-[1.75rem] border border-line bg-panel p-5 md:p-10"><ContactForm /></div>
  </div>
</template>
