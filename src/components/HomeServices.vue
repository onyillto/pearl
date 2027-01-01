<!-- Homepage services. Wide screens: a list beside one photo that follows the pointed-at row.
     Smaller screens: photo cards that stick and stack over each other while scrolling. -->
<script setup>
import { ref } from 'vue'
import { services } from '@/data/services'
import AppIcon from './AppIcon.vue'
import SitePhoto from './SitePhoto.vue'

const active = ref(0)
</script>

<template>
  <section class="shell py-20 md:py-28" aria-labelledby="services-heading">
    <div class="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
      <h2 id="services-heading" class="text-5xl leading-none md:text-7xl">How Pearl can help</h2>
      <RouterLink to="/services" class="text-link">View all services</RouterLink>
    </div>

    <div class="mt-8 md:mt-14 lg:grid lg:grid-cols-[5fr_6fr] lg:gap-16">
      <!-- Decorative here: the service pages describe the same photos. -->
      <div class="relative hidden overflow-hidden rounded-[1.75rem] lg:block" aria-hidden="true">
        <SitePhoto
          v-for="(service, index) in services"
          :id="service.photo"
          :key="service.slug"
          sizes="45vw"
          class="absolute inset-0 size-full transition-[opacity,scale] duration-1000 ease-out motion-reduce:transition-none"
          :class="index === active ? 'scale-100 opacity-100' : 'scale-110 opacity-0'"
        />
      </div>

      <ul class="grid gap-5 lg:block lg:border-t lg:border-line">
        <li
          v-for="(service, index) in services"
          :key="service.slug"
          class="sticky top-(--stack) lg:static lg:border-b lg:border-line"
          :style="{ '--stack': `${6 + index * 0.75}rem` }"
          @pointerenter="active = index"
          @focusin="active = index"
        >
          <RouterLink
            :to="`/services/${service.slug}`"
            class="max-lg:theme-dark relative isolate flex h-[25rem] flex-col justify-end overflow-hidden rounded-[1.75rem] border border-panel-edge bg-panel shadow-[0_-1rem_2.5rem_rgb(0_0_0/0.55)] max-lg:light:shadow-[0_-0.25rem_1.25rem_rgb(0_0_0/0.18)] lg:h-auto lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:overflow-visible lg:rounded-sm lg:border-0 lg:bg-transparent lg:py-8 lg:shadow-none"
          >
            <SitePhoto :id="service.photo" sizes="(min-width: 1024px) 1px, 100vw" class="absolute inset-0 -z-20 size-full lg:hidden" />
            <div class="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/60 via-45% to-transparent to-85% lg:hidden" />

            <div class="p-6 transition-transform duration-500 ease-out motion-reduce:transition-none sm:p-8 lg:p-0" :class="{ 'lg:translate-x-4': index === active }">
              <h3 class="text-4xl leading-none transition-colors duration-500 lg:text-[2.75rem]" :class="{ 'lg:text-accent': index === active }">
                {{ service.title }}
              </h3>
              <p class="mt-3 max-w-md leading-relaxed text-white/90 lg:text-muted">{{ service.summary }}</p>
            </div>

            <div
              class="absolute top-5 right-5 flex size-12 shrink-0 items-center justify-center rounded-full border border-gold bg-ink/60 text-accent transition-colors duration-500 lg:static lg:bg-transparent"
              :class="{ 'lg:!bg-gold lg:!text-ink': index === active }"
            >
              <AppIcon name="arrow" class="size-5 -rotate-45 transition-transform duration-500 motion-reduce:transition-none" :class="{ 'lg:rotate-0': index === active }" />
            </div>
          </RouterLink>
        </li>
      </ul>
    </div>
  </section>
</template>
