<script setup>
import AppBreadcrumbs from '@/components/AppBreadcrumbs.vue'
import AppIcon from '@/components/AppIcon.vue'
import BaseButton from '@/components/BaseButton.vue'
import ListingCard from '@/components/ListingCard.vue'
import ListingEnquiryForm from '@/components/ListingEnquiryForm.vue'
import ListingGallery from '@/components/ListingGallery.vue'
import StatusLabel from '@/components/StatusLabel.vue'
import { site, whatsappLink } from '@/data/site'
import { basePath, findListing, formatNaira, formatPrice, intents, similarListings, specItems } from '@/lib/listings'

const props = defineProps({
  category: { type: String, required: true },
  slug: { type: String, required: true },
})

const listing = findListing(props.category, props.slug)
const isShortlet = props.category === 'shortlet'
const parent = { label: isShortlet ? 'Shortlets' : 'Properties', to: basePath(props.category) }
const open = listing && ['available', 'pending'].includes(listing.status)
const similar = listing ? similarListings(listing) : []
const ask = listing && whatsappLink(`Hello Pearl, I would like to enquire about ${listing.title} (ref ${listing.reference}).`)
const priceLabel = listing && { rent: 'Rent', sale: 'Sale price', shortlet: 'Rate' }[listing.intent]
</script>

<template>
  <div v-if="!listing" class="shell py-16 md:py-24">
    <h1 class="max-w-3xl text-6xl leading-none md:text-8xl">This listing is no longer here</h1>
    <p class="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
      It may have been removed, or the address may be wrong. You can browse current listings or ask our team for help.
    </p>
    <div class="mt-8 flex flex-col gap-3 sm:flex-row">
      <BaseButton :to="parent.to">Browse {{ parent.label }}</BaseButton>
      <BaseButton :href="whatsappLink()" variant="outline">Chat on WhatsApp</BaseButton>
    </div>
  </div>

  <div v-else class="shell pt-6 pb-16 md:pb-24">
    <AppBreadcrumbs :parent="parent" :current="listing.title" />
    <p v-if="listing.demo" class="mt-3 w-fit rounded-full border border-gold px-4 py-2 text-sm font-medium">
      Demo listing for development. This is not a real property.
    </p>
    <ListingGallery :images="listing.images" class="mt-5" />

    <div class="mt-10 grid gap-12 lg:grid-cols-[1fr_24rem] lg:items-start lg:gap-16">
      <div>
        <div class="flex flex-wrap items-center gap-3 text-sm text-muted">
          <StatusLabel :status="listing.status" class="!rounded-full" />
          <span>{{ listing.type }}, {{ intents[listing.intent].toLowerCase() }}</span>
          <span>Ref {{ listing.reference }}</span>
        </div>
        <h1 class="mt-5 text-5xl leading-none md:text-7xl">{{ listing.title }}</h1>
        <p class="mt-4 flex items-center gap-2 text-lg text-muted"><AppIcon name="location" class="size-5 shrink-0 text-accent" />{{ listing.neighbourhood }}, {{ listing.city }}</p>
        <p class="mt-6 text-3xl font-semibold">
          {{ formatPrice(listing) }}
          <span v-if="listing.price != null && listing.period" class="text-base font-normal">{{ listing.period }}</span>
        </p>
        <ul v-if="specItems(listing).length" class="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fit,minmax(8.5rem,1fr))]">
          <li v-for="spec in specItems(listing)" :key="spec.text" class="rounded-2xl border border-line bg-panel p-4 font-medium">
            <AppIcon :name="spec.icon" class="mb-3 size-6 text-accent" />{{ spec.text }}
          </li>
        </ul>

        <h2 class="mt-14 text-4xl">About this {{ isShortlet ? 'shortlet' : 'property' }}</h2>
        <p class="mt-4 text-lg leading-relaxed whitespace-pre-line">{{ listing.description }}</p>
        <ul v-if="listing.features?.length" class="mt-5 grid gap-3">
          <li v-for="feature in listing.features" :key="feature" class="flex items-start gap-3"><AppIcon name="check" class="mt-0.5 size-5 shrink-0 text-accent" />{{ feature }}</li>
        </ul>

        <template v-if="listing.amenities?.length">
          <h2 class="mt-14 text-4xl">Amenities</h2>
          <ul class="mt-4 flex flex-wrap gap-2">
            <li v-for="amenity in listing.amenities" :key="amenity" class="rounded-full border border-panel-edge px-5 py-2.5">{{ amenity }}</li>
          </ul>
        </template>

        <h2 class="mt-14 text-4xl">Costs</h2>
        <dl class="mt-4 rounded-2xl border border-line bg-panel px-5">
          <div class="flex justify-between gap-4 py-4">
            <dt>{{ priceLabel }}</dt>
            <dd class="text-right font-medium">
              {{ formatPrice(listing) }} <template v-if="listing.price != null">{{ listing.period }}</template>
            </dd>
          </div>
          <div v-for="fee in listing.fees" :key="fee.label" class="flex justify-between gap-4 border-t border-line py-4">
            <dt>{{ fee.label }}</dt>
            <dd class="text-right font-medium">{{ formatNaira(fee.amount) }}</dd>
          </div>
        </dl>
        <p class="mt-3 text-sm text-muted">Only confirmed costs are shown. Ask our team whether any others apply.</p>

        <template v-if="listing.locationNote">
          <h2 class="mt-14 text-4xl">Location</h2>
          <p class="mt-3 leading-relaxed">{{ listing.locationNote }}</p>
        </template>

        <p class="mt-10 border-t border-line pt-5 text-sm leading-relaxed text-muted">
          <template v-if="listing.pearlOperated">This {{ isShortlet ? 'shortlet' : 'property' }} is operated by {{ site.name }}.</template>
          <template v-else>Listed by {{ site.name }} on behalf of a third-party owner or provider.</template>
        </p>
      </div>

      <aside aria-label="Enquire" class="rounded-[1.75rem] border border-panel-edge bg-panel p-5 md:p-7">
        <template v-if="open">
          <p v-if="listing.status === 'pending'" class="mb-5 border-b border-line pb-5 text-sm leading-relaxed">
            This listing is under offer. You can still enquire, but it may not become available.
          </p>
          <ListingEnquiryForm :listing="listing" />
          <p class="mt-6 border-t border-line pt-4 text-sm">
            Just have a question? <a :href="ask" target="_blank" rel="noopener" class="text-link">Enquire on WhatsApp</a>
          </p>
        </template>
        <template v-else>
          <h2 class="text-3xl">No longer available</h2>
          <p class="mt-3 leading-relaxed text-muted">Tell us what you liked about it and our team can help you find something similar.</p>
          <BaseButton :href="whatsappLink(`Hello Pearl, I am looking for something similar to ${listing.title} (ref ${listing.reference}).`)" class="mt-5">
            Ask for something similar
          </BaseButton>
        </template>
      </aside>
    </div>

    <section v-if="similar.length" class="mt-20" aria-labelledby="similar-heading">
      <h2 id="similar-heading" class="text-4xl leading-none md:text-6xl">Similar and available</h2>
      <ul class="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <li v-for="item in similar" :key="item.reference" v-reveal><ListingCard :listing="item" heading="h3" /></li>
      </ul>
    </section>
  </div>
</template>
