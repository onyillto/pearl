<!-- Enquiry button fixed to the corner of every page. Its message matches the page. -->
<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { services } from '@/data/services'
import { whatsappLink } from '@/data/site'
import { findListing } from '@/lib/listings'
import WhatsappIcon from './WhatsappIcon.vue'

const route = useRoute()
const link = computed(() => {
  const listing = route.meta.category && findListing(route.meta.category, route.params.slug)
  if (listing) return whatsappLink(`Hello Pearl, I would like to enquire about ${listing.title} (ref ${listing.reference}).`)
  const service = services.find((item) => route.path === `/services/${item.slug}`)
  if (service) return whatsappLink(`Hello Pearl, I would like to ask about ${service.title}.`)
  return whatsappLink()
})
</script>

<template>
  <aside aria-label="Quick enquiry" class="fixed right-4 bottom-4 mr-(--scrollbar-width,0px) z-30 md:right-6 md:bottom-6">
    <a
      :href="link"
      target="_blank"
      rel="noopener"
      aria-label="Enquire on WhatsApp"
      class="flex size-14 items-center justify-center rounded-full border-2 border-white bg-whatsapp text-white shadow-md transition-colors hover:bg-ink focus-visible:outline-gold"
    >
      <WhatsappIcon class="size-7" />
    </a>
  </aside>
</template>
