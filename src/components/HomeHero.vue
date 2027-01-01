<script setup>
import BaseButton from '@/components/BaseButton.vue'
import SitePhoto from '@/components/SitePhoto.vue'
import { site } from '@/data/site'
</script>

<template>
  <section class="theme-dark relative isolate flex min-h-svh flex-col overflow-hidden">
    <img
      src="/photos/hero-1600.webp"
      srcset="/photos/hero-800.webp 800w, /photos/hero-1600.webp 1600w, /photos/hero-2400.webp 2400w"
      sizes="(max-aspect-ratio: 4/3) 133vh, 100vw"
      alt="Living room with black sofas and a curved backlit mirror"
      fetchpriority="high"
      class="absolute inset-0 -z-20 size-full object-cover object-[74%_50%] lg:object-[50%_55%]"
    />
    <!-- Keeps the text readable: a fade from below, plus one from the left on wide screens. -->
    <div class="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/70 via-55% to-ink/20 lg:via-ink/5 lg:via-40% lg:to-ink/15" />
    <div class="absolute inset-0 -z-10 hidden bg-linear-to-r from-ink/90 via-ink/60 via-40% to-transparent to-65% lg:block" />

    <div class="shell flex flex-1 flex-col justify-end pt-28 pb-24 sm:pb-0 lg:justify-center lg:pt-32">
      <h1 class="max-w-2xl text-[3.25rem] leading-[0.98] text-white md:text-7xl xl:text-[5.5rem]">
        Find a Space That Feels Like Home.
      </h1>
      <p class="mt-5 max-w-lg text-base leading-relaxed text-white/90 md:text-lg">
        Discover quality apartments, comfortable shortlets and property opportunities in {{ site.locations.join(' and ') }}.
      </p>
      <div class="mt-7 flex flex-wrap items-center gap-x-3 gap-y-3 sm:mt-8 sm:gap-x-6">
        <BaseButton to="/properties">Explore Properties</BaseButton>
        <RouterLink to="/services" class="group flex min-h-12 items-center gap-2.5 text-sm font-medium sm:gap-3 sm:text-base">
          <span class="flex size-10 items-center justify-center rounded-full bg-white/20 backdrop-blur transition-colors group-hover:bg-gold group-hover:text-ink" aria-hidden="true">→</span>
          Our Services
        </RouterLink>
      </div>
    </div>

    <!-- Hidden on phones, where the floating WhatsApp button would cover it. -->
    <div class="shell hidden justify-end pt-12 pb-24 sm:flex lg:pb-28 min-[90rem]:pb-56">
            <RouterLink
        to="/gallery"
        class="group flex w-full max-w-sm items-center gap-4 rounded-2xl border border-white/20 bg-ink/60 p-2.5 pr-5 backdrop-blur-md transition-colors hover:border-gold"
      >
        <SitePhoto id="62" sizes="7rem" eager class="h-24 w-28 shrink-0 rounded-xl" />
        <span class="text-sm leading-relaxed">
          Real interiors, photographed room by room.
          <span class="mt-2 block font-medium text-accent">View the gallery <span aria-hidden="true">→</span></span>
        </span>
      </RouterLink>
    </div>
  </section>
</template>
