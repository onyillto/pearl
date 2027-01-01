<script setup>
import { computed } from 'vue'
import AppIcon from '@/components/AppIcon.vue'
import FaqList from '@/components/FaqList.vue'
import ListingCard from '@/components/ListingCard.vue'
import PageHero from '@/components/PageHero.vue'
import PropertyRequest from '@/components/PropertyRequest.vue'
import SitePhoto from '@/components/SitePhoto.vue'
import { cityPages } from '@/data/cities'
import { basePath, publicListings } from '@/lib/listings'

const props = defineProps({ page: { type: Object, required: true } })

const listings = publicListings
  .filter((item) => item.category === props.page.category && item.city === props.page.city && item.status === 'available')
  .slice(0, 6)
const others = computed(() => cityPages.filter((item) => item.path !== props.page.path))
</script>

<template>
  <PageHero :photo="page.photo" :title="page.label" :intro="page.intro">
    <!-- Room for the panel that overlaps the banner. -->
    <template #bottom><div class="h-20" /></template>
  </PageHero>

  <PropertyRequest :intent="page.intent" :location="page.city" class="-mt-24" />

  <section v-if="listings.length" class="shell pt-20 md:pt-28" aria-labelledby="listings-heading">
    <div class="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
      <h2 id="listings-heading" class="text-4xl leading-none md:text-6xl">Available in {{ page.city }}</h2>
      <RouterLink :to="{ path: basePath(page.category), query: { city: page.city } }" class="text-link">See all in {{ page.city }}</RouterLink>
    </div>
    <ul class="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <li v-for="listing in listings" :key="listing.reference" v-reveal><ListingCard :listing="listing" heading="h3" /></li>
    </ul>
  </section>

  <section class="shell grid gap-10 py-20 md:py-28 lg:grid-cols-2 lg:items-center lg:gap-20" aria-labelledby="how-heading">
    <SitePhoto :id="page.service.photo" class="h-80 w-full rounded-[1.75rem] md:h-[34rem]" />
    <div>
      <h2 id="how-heading" class="text-4xl leading-none md:text-6xl">How it works in {{ page.city }}</h2>
      <ol class="mt-8 border-b border-line">
        <li v-for="(step, index) in page.service.steps" :key="step" class="flex gap-6 border-t border-line py-6">
          <span class="w-8 shrink-0 font-display text-5xl leading-none font-semibold text-accent lining-nums" aria-hidden="true">{{ index + 1 }}</span>
          <p class="text-lg leading-relaxed">{{ step }}</p>
        </li>
      </ol>
      <RouterLink :to="`/services/${page.service.slug}`" class="text-link mt-6">More about {{ page.service.title }}</RouterLink>
    </div>
  </section>

  <section class="border-t border-line bg-panel" aria-labelledby="faq-heading">
    <div class="shell grid gap-10 py-20 md:py-28 lg:grid-cols-[2fr_3fr] lg:gap-20">
      <h2 id="faq-heading" class="text-4xl leading-none md:text-6xl">Common questions</h2>
      <FaqList :items="page.faqs" />
    </div>
  </section>

  <nav class="shell py-16 md:py-24" aria-labelledby="more-heading">
    <h2 id="more-heading" class="text-4xl leading-none md:text-5xl">Keep looking</h2>
    <ul class="mt-8 border-b border-line">
      <li v-for="item in others" :key="item.path" class="border-t border-line">
        <RouterLink :to="item.path" class="group flex items-center justify-between gap-6 py-6">
          <span class="font-display text-3xl leading-none font-semibold transition-colors group-hover:text-accent md:text-5xl">{{ item.label }}</span>
          <AppIcon name="arrow" class="size-7 shrink-0 -rotate-45 text-accent transition-transform duration-500 group-hover:rotate-0" />
        </RouterLink>
      </li>
    </ul>
  </nav>
</template>
