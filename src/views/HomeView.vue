<script setup>
import BaseButton from '@/components/BaseButton.vue'
import FeaturedListings from '@/components/FeaturedListings.vue'
import HomeHero from '@/components/HomeHero.vue'
import HomeServices from '@/components/HomeServices.vue'
import PropertyRequest from '@/components/PropertyRequest.vue'
import PropertySearch from '@/components/PropertySearch.vue'
import SitePhoto from '@/components/SitePhoto.vue'
import { cityPages } from '@/data/cities'
import { site, values } from '@/data/site'
import { publicListings } from '@/lib/listings'

const featured = publicListings.filter((item) => item.featured && item.status === 'available').slice(0, 6)

const cityPhotos = { Lagos: '62', Abuja: '52' }

const steps = [
  { title: 'Tell us what you need', text: 'Share the area, type of space, budget and timing that suit you.' },
  { title: 'Review suitable options', text: 'Pearl looks for spaces that fit and shares the details with you.' },
  { title: 'Arrange an inspection', text: 'Ask to see a property. Your visit is booked once our team confirms the time.' },
]
</script>

<template>
  <HomeHero />

  <!-- On wide screens the panel sits over the foot of the hero, which leaves room for it. -->
  <PropertySearch v-if="publicListings.length" class="pt-10 lg:-mt-20 lg:pt-0 min-[90rem]:-mt-48" />
  <PropertyRequest v-else class="pt-10 lg:-mt-20 lg:pt-0 min-[90rem]:-mt-48" />

  <FeaturedListings v-if="featured.length" :listings="featured" />

  <HomeServices />

  <section class="bg-panel lg:grid lg:grid-cols-2" aria-labelledby="why-heading">
    <div class="relative h-72 md:h-96 lg:h-auto">
      <SitePhoto id="65" class="absolute inset-0 size-full" />
    </div>
    <div class="px-5 py-16 md:px-8 lg:py-24 lg:pr-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pl-16">
      <h2 id="why-heading" class="text-4xl md:text-5xl">More Than Finding a Property. Creating Better Experiences.</h2>
      <p class="mt-5 leading-relaxed text-muted">
        At Pearl, we understand that finding a home, booking accommodation or managing a property involves more than a
        transaction. We focus on professional service, transparent communication, carefully presented properties and
        practical solutions.
      </p>
      <dl class="mt-8 grid gap-6 sm:grid-cols-2">
        <div v-for="value in values" :key="value.title" class="border-t border-gold pt-4">
          <dt class="font-medium">{{ value.title }}</dt>
          <dd class="mt-1 text-sm leading-relaxed text-muted">{{ value.text }}</dd>
        </div>
      </dl>
      <RouterLink to="/about" class="text-link mt-8">More about Pearl</RouterLink>
    </div>
  </section>

  <section class="shell py-20 md:py-28" aria-labelledby="steps-heading">
    <h2 id="steps-heading" class="text-4xl md:text-5xl">Finding a space with Pearl</h2>
    <ol class="mt-10 grid gap-8 md:grid-cols-3">
      <li v-for="(step, index) in steps" :key="step.title" class="border-t border-line pt-5">
        <span class="font-display text-4xl" aria-hidden="true">{{ index + 1 }}</span>
        <h3 class="mt-3 text-2xl">{{ step.title }}</h3>
        <p class="mt-2 max-w-sm leading-relaxed text-muted">{{ step.text }}</p>
      </li>
    </ol>
  </section>

  <section class="shell pb-20 md:pb-28" aria-labelledby="gallery-heading">
    <div class="flex flex-wrap items-end justify-between gap-4">
      <h2 id="gallery-heading" class="text-4xl md:text-5xl">Take a look inside</h2>
      <RouterLink to="/gallery" class="text-link">View the gallery</RouterLink>
    </div>
    <ul class="mt-10 grid grid-cols-2 gap-2 md:gap-4 lg:grid-cols-4">
      <li v-for="id in ['42', '22', '23', '03']" :key="id">
        <SitePhoto :id="id" sizes="(min-width: 1024px) 25vw, 50vw" class="aspect-[4/3] w-full rounded-sm" />
      </li>
    </ul>
  </section>

  <section class="border-y border-gold bg-panel" aria-labelledby="owner-heading">
    <div class="shell grid gap-8 py-16 md:py-20 lg:grid-cols-[1.5fr_auto] lg:items-center">
      <div class="max-w-2xl">
        <h2 id="owner-heading" class="text-4xl md:text-5xl">Have a Property You Want to Rent, Sell or Market?</h2>
        <p class="mt-5 leading-relaxed text-muted">
          We welcome property owners and accommodation providers. Partner with {{ site.name }} to present your property
          to prospective clients. Tell us about your property and the support you need, and our team will get in touch.
        </p>
      </div>
      <BaseButton to="/list-your-property">Partner With Pearl</BaseButton>
    </div>
  </section>

  <section class="shell py-20 md:py-28" aria-labelledby="locations-heading">
    <h2 id="locations-heading" class="text-4xl md:text-5xl">Serving Lagos and Abuja</h2>
    <ul class="mt-8 grid gap-4 md:mt-10 md:grid-cols-2 md:gap-6">
      <li v-for="city in site.locations" :key="city" class="relative isolate overflow-hidden rounded-[1.75rem]">
        <SitePhoto :id="cityPhotos[city]" class="aspect-[4/3] w-full md:aspect-[16/10]" />
        <div class="theme-dark absolute inset-x-0 bottom-0 bg-linear-to-t from-ink via-ink/75 to-transparent px-6 pt-24 pb-6 md:px-8 md:pb-8">
          <h3 class="text-4xl leading-none md:text-5xl">{{ city }}</h3>
          <div class="mt-4 flex flex-wrap gap-2">
            <RouterLink
              v-for="page in cityPages.filter((item) => item.city === city)"
              :key="page.path"
              :to="page.path"
              class="flex min-h-11 items-center rounded-full border border-white/40 bg-ink/50 px-4 text-sm font-medium text-white transition-colors hover:border-gold hover:bg-gold hover:text-ink"
            >
              {{ page.label }}
            </RouterLink>
          </div>
        </div>
      </li>
    </ul>
  </section>
</template>
