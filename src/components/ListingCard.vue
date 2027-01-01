<script setup>
import { computed } from 'vue'
import { formatPrice, intents, listingPath, specItems } from '@/lib/listings'
import AppIcon from './AppIcon.vue'
import ListingImage from './ListingImage.vue'
import StatusLabel from './StatusLabel.vue'

const props = defineProps({
  listing: { type: Object, required: true },
  heading: { type: String, default: 'h2' },
})
const path = computed(() => listingPath(props.listing))
const photos = computed(() => props.listing.images?.length ?? 0)
</script>

<template>
  <article class="group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-line bg-panel transition-colors duration-300 hover:border-gold">
    <div class="theme-dark relative isolate overflow-hidden">
      <ListingImage
        :image="listing.images?.[0]"
        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
        class="aspect-[4/3] w-full transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
      />
      <div class="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-ink/90 to-transparent" />
      <StatusLabel :status="listing.status" class="absolute top-4 left-4 !rounded-full" />
      <span v-if="photos > 1" class="absolute top-4 right-4 rounded-full bg-ink/80 px-2.5 py-1 text-xs text-white">{{ photos }} photos</span>
      <p class="absolute inset-x-5 bottom-4 text-xl font-semibold text-white">
        {{ formatPrice(listing) }}
        <span v-if="listing.price != null && listing.period" class="text-sm font-normal text-white/90">{{ listing.period }}</span>
      </p>
    </div>
    <div class="flex flex-1 flex-col p-5">
      <p class="text-sm text-muted">{{ listing.type }}, {{ intents[listing.intent].toLowerCase() }}</p>
      <component :is="heading" class="mt-1 text-[1.7rem] leading-[1.1] !text-fg">{{ listing.title }}</component>
      <p class="mt-2 flex items-center gap-2 text-sm text-muted">
        <AppIcon name="location" class="size-4 shrink-0 text-accent" />{{ listing.neighbourhood }}, {{ listing.city }}
      </p>
      <ul class="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
        <li v-for="spec in specItems(listing).slice(0, 4)" :key="spec.text" class="flex items-center gap-1.5">
          <AppIcon :name="spec.icon" class="size-4 shrink-0 text-accent" />{{ spec.text }}
        </li>
      </ul>
      <p v-if="listing.category === 'shortlet' && listing.amenities?.length" class="mt-3 text-sm text-muted">
        {{ listing.amenities.slice(0, 3).join(', ') }}
      </p>
      <div class="mt-auto pt-5">
        <!-- The link covers the whole card. -->
        <RouterLink :to="path" class="flex items-center justify-between border-t border-line pt-4 font-medium after:absolute after:inset-0">
          <span>{{ listing.category === 'shortlet' ? 'View and enquire' : 'View details' }}<span class="sr-only">: {{ listing.title }}</span></span>
          <AppIcon name="arrow" class="size-5 text-accent transition-transform duration-300 group-hover:translate-x-1" />
        </RouterLink>
      </div>
    </div>
  </article>
</template>
