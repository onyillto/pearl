<!-- Photo banner for inner pages. It runs up behind the floating navbar. -->
<script setup>
import SitePhoto from './SitePhoto.vue'

defineProps({
  photo: { type: String, required: true },
  title: { type: String, required: true },
  intro: { type: String, default: '' },
  tall: { type: Boolean, default: false },
})
</script>

<template>
  <section class="theme-dark relative isolate -mt-20 flex flex-col overflow-hidden" :class="tall ? 'min-h-[38rem] lg:min-h-[86svh]' : 'min-h-[30rem] lg:min-h-[34rem]'">
    <SitePhoto :id="photo" eager sizes="100vw" class="hero-photo absolute inset-0 -z-20 size-full" />
    <div class="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/60 via-50% to-ink/25" />
    <div class="absolute inset-0 -z-10 hidden bg-linear-to-r from-ink/75 to-transparent to-65% lg:block" />
    <div class="shell pt-28"><slot name="top" /></div>
    <div class="shell mt-auto pt-10 pb-14 md:pb-20">
      <h1 class="max-w-4xl text-5xl leading-none text-white md:text-7xl xl:text-8xl">{{ title }}</h1>
      <p v-if="intro" class="mt-5 max-w-xl text-lg leading-relaxed text-white/90">{{ intro }}</p>
      <div v-if="$slots.default" class="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"><slot /></div>
    </div>
    <slot name="bottom" />
  </section>
</template>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
  .hero-photo {
    animation: settle 2.4s cubic-bezier(0.22, 1, 0.36, 1);
  }
}
@keyframes settle {
  from {
    scale: 1.08;
  }
}
</style>
