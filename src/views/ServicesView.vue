<script setup>
import AppIcon from '@/components/AppIcon.vue'
import SitePhoto from '@/components/SitePhoto.vue'
import { services } from '@/data/services'
</script>

<template>
  <div class="overflow-hidden pt-14 pb-20 md:pt-20 md:pb-28">
    <div class="shell grid gap-6 lg:grid-cols-[3fr_2fr] lg:items-end">
      <h1 class="text-6xl leading-[0.95] md:text-8xl">Our Services</h1>
      <p class="max-w-md text-lg leading-relaxed text-muted">
        Support for people looking for a space, and for the owners who provide them, across Lagos and Abuja.
      </p>
    </div>

    <section
      v-for="(service, index) in services"
      :key="service.slug"
      v-reveal
      class="group relative mt-14 grid items-center gap-7 md:mt-20 lg:grid-cols-12 lg:gap-0"
    >
      <div
        class="h-72 overflow-hidden sm:h-96 lg:col-span-7 lg:h-[34rem]"
        :class="index % 2 ? 'ml-5 rounded-l-[1.75rem] lg:order-2 lg:ml-0' : 'mr-5 rounded-r-[1.75rem] lg:mr-0'"
      >
        <SitePhoto :id="service.photo" sizes="(min-width: 1024px) 60vw, 100vw" class="size-full transition-transform duration-1000 ease-out group-hover:scale-105 motion-reduce:transition-none" />
      </div>
      <div class="px-5 md:px-8 lg:col-span-5 lg:px-14 xl:px-20" :class="{ 'lg:justify-self-end': index % 2 }">
        <h2 class="text-4xl leading-none md:text-6xl">{{ service.title }}</h2>
        <p class="mt-5 max-w-md leading-relaxed text-muted">{{ service.intro }}</p>
        <ul class="mt-6 flex max-w-md flex-wrap gap-2">
          <li v-for="item in service.scope.slice(0, 4)" :key="item" class="rounded-full border border-panel-edge px-4 py-2 text-sm">{{ item }}</li>
        </ul>
        <!-- The link covers the photo and text. -->
        <RouterLink :to="`/services/${service.slug}`" class="mt-8 flex w-fit items-center gap-4 font-medium after:absolute after:inset-0">
          <span class="flex size-12 items-center justify-center rounded-full bg-gold text-ink"><AppIcon name="arrow" class="size-5 transition-transform duration-500 group-hover:-rotate-45" /></span>
          Explore {{ service.title }}
        </RouterLink>
      </div>
    </section>
  </div>
</template>
