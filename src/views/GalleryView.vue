<script setup>
import { RadioGroupItem, RadioGroupRoot } from 'reka-ui'
import { reactive, ref, useTemplateRef } from 'vue'
import PhotoLightbox from '@/components/PhotoLightbox.vue'
import { photoGroups } from '@/data/photos'
import { whatsappLink } from '@/data/site'

const ALL = 'All rooms'
const rooms = [ALL, ...photoGroups.map((group) => group.title)]
const room = ref(ALL)

const lightboxes = useTemplateRef('lightboxes')
const selected = reactive(photoGroups.map(() => 0))

function show(group, index) {
  selected[group] = index
  lightboxes.value[group].open()
}
</script>

<template>
  <div class="shell pt-14 pb-20 md:pt-20 md:pb-28">
    <div class="grid gap-6 lg:grid-cols-[3fr_2fr] lg:items-end">
      <h1 class="text-6xl leading-[0.95] md:text-8xl">Gallery</h1>
      <div>
        <p class="max-w-md text-lg leading-relaxed text-muted">
          A look at interiors, room by room. These photos are not listings and do not show what is available now.
        </p>
        <a :href="whatsappLink('Hello Pearl, I saw your gallery and would like to ask what is available.')" target="_blank" rel="noopener" class="text-link mt-2">Ask what is available</a>
      </div>
    </div>

    <RadioGroupRoot
      v-model="room"
      aria-label="Room"
      orientation="horizontal"
      class="sticky top-22 z-20 -mx-5 mt-10 flex gap-2 overflow-x-auto bg-page/95 px-5 py-3 [scrollbar-width:none] md:-mx-8 md:flex-wrap md:px-8"
    >
      <RadioGroupItem
        v-for="name in rooms"
        :key="name"
        :value="name"
        class="min-h-11 shrink-0 cursor-pointer rounded-full border border-panel-edge bg-panel px-5 text-sm font-medium transition-colors hover:border-gold focus-visible:outline-fg data-[state=checked]:border-gold data-[state=checked]:bg-gold data-[state=checked]:text-ink"
      >
        {{ name }}
      </RadioGroupItem>
    </RadioGroupRoot>

    <section
      v-for="(group, g) in photoGroups"
      v-show="room === ALL || room === group.title"
      :key="group.title"
      class="mt-10 first-of-type:mt-6 md:mt-16"
      :aria-labelledby="`gallery-${g}`"
    >
      <h2 :id="`gallery-${g}`" class="text-3xl md:text-5xl">{{ group.title }}</h2>
      <!-- Photos stretch to fill each row, so rows always end flush. -->
      <ul class="mt-5 flex flex-wrap gap-2 md:gap-3">
        <li
          v-for="(image, i) in group.photos"
          :key="image.id"
          v-reveal
          class="h-44 grow basis-[42%] first:h-72 first:basis-full md:h-72 md:basis-64 md:first:h-72 md:first:basis-[34rem] md:only:h-[34rem] lg:h-80 lg:first:h-80 lg:only:h-[38rem]"
        >
          <button type="button" class="group block size-full cursor-pointer overflow-hidden rounded-2xl" aria-haspopup="dialog" @click="show(g, i)">
            <img
              :src="image.thumb"
              :srcset="image.srcset"
              :sizes="i === 0 ? '(min-width: 768px) 50rem, 100vw' : '(min-width: 768px) 30rem, 50vw'"
              :alt="image.alt"
              :loading="g === 0 ? 'eager' : 'lazy'"
              decoding="async"
              class="size-full bg-line object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
            />
          </button>
        </li>
      </ul>
      <PhotoLightbox ref="lightboxes" v-model="selected[g]" :images="group.photos" />
    </section>
  </div>
</template>
