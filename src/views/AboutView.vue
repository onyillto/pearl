<script setup>
import AppIcon from '@/components/AppIcon.vue'
import BaseButton from '@/components/BaseButton.vue'
import PageHero from '@/components/PageHero.vue'
import SitePhoto from '@/components/SitePhoto.vue'
import { services } from '@/data/services'
import { site, values } from '@/data/site'
</script>

<template>
  <PageHero photo="65" title="About Pearl" :intro="site.description" tall />

  <section class="shell grid gap-16 py-20 md:gap-24 md:py-32" aria-label="Mission and vision">
    <div v-reveal class="grid gap-4 lg:grid-cols-[1fr_3fr] lg:gap-12">
      <h2 class="text-3xl lg:pt-2">Our mission</h2>
      <p class="font-display text-3xl leading-tight font-semibold text-balance md:text-5xl">
        To simplify property transactions, improve accommodation experiences and enhance living spaces by providing
        accessible, reliable and professional property solutions.
      </p>
    </div>
    <div v-reveal class="grid gap-4 lg:grid-cols-[1fr_3fr] lg:gap-12">
      <h2 class="text-3xl lg:pt-2">Our vision</h2>
      <p class="font-display text-3xl leading-tight font-semibold text-balance md:text-5xl">
        To become a trusted and recognised property services brand, known for excellence in real estate, hospitality,
        property management and interior design across Nigeria and beyond.
      </p>
    </div>
  </section>

  <section class="bg-gold text-ink" aria-labelledby="how-heading">
    <div class="lg:grid lg:grid-cols-2">
      <SitePhoto id="03" class="h-80 w-full md:h-[28rem] lg:h-full" />
      <div class="px-5 py-16 md:px-8 md:py-24 lg:pr-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pl-16">
        <h2 id="how-heading" class="text-5xl leading-none !text-ink md:text-6xl">How we work</h2>
        <p class="mt-5 max-w-lg leading-relaxed">
          We connect property owners, investors, tenants, guests and people who need property-related services.
        </p>
        <dl class="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          <div v-for="value in values" :key="value.title" class="border-t border-ink/40 pt-4">
            <dt class="font-display text-2xl leading-tight font-semibold">{{ value.title }}</dt>
            <dd class="mt-2 leading-relaxed">{{ value.text }}</dd>
          </div>
        </dl>
      </div>
    </div>
  </section>

  <nav class="shell py-20 md:py-28" aria-labelledby="about-services">
    <h2 id="about-services" class="text-3xl">What we do</h2>
    <ul class="mt-6 border-b border-line">
      <li v-for="service in services" :key="service.slug" v-reveal class="border-t border-line">
        <RouterLink :to="`/services/${service.slug}`" class="group flex items-center justify-between gap-6 py-6 md:py-8">
          <span class="font-display text-4xl leading-none font-semibold transition-[color,translate] duration-500 group-hover:translate-x-4 group-hover:text-accent motion-reduce:transition-none md:text-7xl">{{ service.title }}</span>
          <AppIcon name="arrow" class="size-7 shrink-0 -rotate-45 text-accent transition-transform duration-500 group-hover:rotate-0 md:size-10" />
        </RouterLink>
      </li>
    </ul>
  </nav>

  <section class="theme-dark relative isolate flex min-h-[36rem] items-end overflow-hidden" aria-labelledby="owners-heading">
    <SitePhoto id="50" sizes="100vw" class="absolute inset-0 -z-20 size-full" />
    <div class="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/70 to-ink/20" />
    <div class="shell grid gap-8 py-16 md:py-20 lg:grid-cols-[3fr_2fr] lg:items-end">
      <h2 id="owners-heading" class="text-5xl leading-none !text-white md:text-7xl">Working with property owners</h2>
      <div>
        <p class="leading-relaxed text-white/90">
          Most of the properties Pearl presents belong to third-party owners and accommodation providers. We market them
          and connect them with prospective clients. We welcome landlords, developers, shortlet owners and accommodation
          providers.
        </p>
        <div class="mt-7 flex flex-col gap-3 sm:flex-row">
          <BaseButton to="/list-your-property">Partner With Pearl</BaseButton>
          <BaseButton to="/contact" variant="outline">Contact Pearl</BaseButton>
        </div>
      </div>
    </div>
  </section>
</template>
