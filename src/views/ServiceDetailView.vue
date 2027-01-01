<script setup>
import { computed } from 'vue'
import AppBreadcrumbs from '@/components/AppBreadcrumbs.vue'
import AppIcon from '@/components/AppIcon.vue'
import BaseButton from '@/components/BaseButton.vue'
import FaqList from '@/components/FaqList.vue'
import PageHero from '@/components/PageHero.vue'
import SitePhoto from '@/components/SitePhoto.vue'
import { services } from '@/data/services'
import { site, whatsappLink } from '@/data/site'

const props = defineProps({ service: { type: Object, required: true } })
const others = computed(() => services.filter((item) => item.slug !== props.service.slug))
</script>

<template>
  <PageHero :photo="service.photo" :title="service.title" :intro="service.intro" tall>
    <template #top><AppBreadcrumbs :parent="{ label: 'Our Services', to: '/services' }" :current="service.title" /></template>
    <BaseButton :href="whatsappLink(`Hello Pearl, I would like to ask about ${service.title}.`)">{{ service.action }}</BaseButton>
    <BaseButton v-if="service.browse" :to="service.browse.to" variant="outline">{{ service.browse.label }}</BaseButton>
  </PageHero>

  <section class="shell grid gap-10 py-20 md:py-28 lg:grid-cols-[2fr_3fr] lg:gap-20" aria-labelledby="included-heading">
    <h2 id="included-heading" class="text-4xl leading-none md:text-6xl">What is included</h2>
    <ul class="grid gap-3 sm:grid-cols-2">
      <li v-for="item in service.scope" :key="item" v-reveal class="flex min-h-20 items-center gap-4 rounded-2xl border border-line bg-panel px-5 py-4 text-lg last:odd:sm:col-span-2">
        <span class="flex size-9 shrink-0 items-center justify-center rounded-full bg-gold text-ink"><AppIcon name="check" class="size-4 stroke-3" /></span>
        {{ item }}
      </li>
    </ul>
  </section>

  <section class="bg-gold text-ink">
    <div class="shell py-16 md:py-24">
      <h2 class="font-sans text-base font-medium !text-ink">Who it is for</h2>
      <p v-reveal class="mt-4 max-w-5xl font-display text-3xl leading-tight font-semibold text-balance md:text-5xl">{{ service.audience }}</p>
    </div>
  </section>

  <section class="shell py-20 md:py-28" aria-labelledby="how-heading">
    <h2 id="how-heading" class="text-4xl leading-none md:text-6xl">How it works</h2>
    <ol class="mt-10 grid gap-10 md:mt-14 md:grid-cols-3 md:gap-8">
      <li v-for="(step, index) in service.steps" :key="step" v-reveal class="relative border-t-2 border-gold pt-6">
        <span class="font-display text-6xl leading-none font-semibold text-accent" aria-hidden="true">{{ index + 1 }}</span>
        <p class="mt-4 max-w-sm text-lg leading-relaxed">{{ step }}</p>
      </li>
    </ol>
  </section>

  <section class="border-t border-line bg-panel" aria-labelledby="faq-heading">
    <div class="shell grid gap-10 py-20 md:py-28 lg:grid-cols-[2fr_3fr] lg:gap-20">
      <div>
        <h2 id="faq-heading" class="text-4xl leading-none md:text-6xl">Common questions</h2>
        <p class="mt-5 text-muted">Something else on your mind?</p>
        <a :href="`tel:+${site.phoneIntl}`" class="text-link mt-1">Call {{ site.phone }}</a>
      </div>
      <FaqList :items="service.faqs" />
    </div>
  </section>

  <nav class="shell py-16 md:py-24" aria-labelledby="more-heading">
    <h2 id="more-heading" class="text-4xl leading-none md:text-5xl">More from Pearl</h2>
    <ul class="mt-8 grid gap-4 md:grid-cols-3">
      <li v-for="other in others" :key="other.slug" v-reveal>
        <RouterLink :to="`/services/${other.slug}`" class="theme-dark group relative isolate flex h-60 items-end overflow-hidden rounded-[1.75rem] p-6 md:h-80">
          <SitePhoto :id="other.photo" sizes="(min-width: 768px) 33vw, 100vw" class="absolute inset-0 -z-20 size-full transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none" />
          <span class="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/40 to-transparent" />
          <span class="flex w-full items-center justify-between gap-4 font-display text-3xl leading-none font-semibold text-white">
            {{ other.title }}<AppIcon name="arrow" class="size-6 shrink-0 text-gold transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </RouterLink>
      </li>
    </ul>
  </nav>
</template>
