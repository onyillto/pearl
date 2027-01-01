<script setup>
import AppIcon from '@/components/AppIcon.vue'
import OwnerForm from '@/components/OwnerForm.vue'
import PageHero from '@/components/PageHero.vue'

const support = ['Marketing your property', 'Finding tenants or shortlet guests', 'Coordinating inspections', 'Other property support we agree with you']
</script>

<template>
  <PageHero
    photo="64"
    title="Have a Property You Want to Rent, Sell or Market?"
    intro="Partner with Pearl Apartments & Suites to present your property to prospective clients. Tell us about it and our team will get in touch."
    tall
  >
    <!-- Room for the form that overlaps the banner on wide screens. -->
    <template #bottom><div class="lg:h-16" /></template>
  </PageHero>

  <div class="shell grid gap-12 pt-14 pb-20 md:pb-28 lg:grid-cols-[2fr_3fr] lg:gap-16 lg:pt-20">
    <div class="lg:sticky lg:top-28 lg:self-start">
      <h2 class="text-4xl leading-none md:text-5xl">What we can help with</h2>
      <ul class="mt-7 grid gap-4">
        <li v-for="item in support" :key="item" class="flex items-center gap-4 text-lg">
          <span class="flex size-9 shrink-0 items-center justify-center rounded-full bg-gold text-ink"><AppIcon name="check" class="size-4 stroke-3" /></span>
          {{ item }}
        </li>
      </ul>
      <p class="mt-8 max-w-lg border-t border-line pt-6 leading-relaxed text-muted">
        We welcome landlords, developers, shortlet owners and accommodation providers. We only publish a property once we
        have written permission to market it.
      </p>
    </div>
    <div class="relative z-10 rounded-[1.75rem] border border-panel-edge bg-panel p-5 shadow-2xl shadow-black/50 md:p-10 light:shadow-black/15 lg:-mt-40"><OwnerForm /></div>
  </div>
</template>
