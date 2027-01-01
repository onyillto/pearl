<!-- Phones: photos to swipe. Wide screens: one large photo with two beside it. Any photo opens the viewer. -->
<script setup>
import { ref } from 'vue'
import ListingImage from './ListingImage.vue'
import PhotoLightbox from './PhotoLightbox.vue'

const props = defineProps({ images: { type: Array, default: () => [] } })
const index = ref(0)
const lightbox = ref(null)
const more = props.images.length - 3

function show(i) {
  index.value = i
  lightbox.value.open()
}
</script>

<template>
  <ListingImage v-if="!images.length" class="aspect-[16/9] w-full rounded-[1.75rem]" />
  <div v-else>
    <ul
      class="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:grid md:h-[34rem] md:overflow-visible md:px-0 xl:h-[40rem]"
      :class="{ 'md:grid-cols-[2fr_1fr] md:grid-rows-2': images.length > 2, 'md:grid-cols-2': images.length === 2 }"
    >
      <li
        v-for="(image, i) in images"
        :key="image.src"
        class="h-80 shrink-0 snap-start md:h-auto md:min-h-0 md:w-auto"
        :class="[images.length > 1 ? 'w-[88%]' : 'w-full', { 'md:row-span-2': i === 0 && images.length > 2, 'md:hidden': i > 2 }]"
      >
        <button type="button" class="group relative block size-full cursor-pointer overflow-hidden rounded-[1.5rem]" aria-haspopup="dialog" @click="show(i)">
          <ListingImage
            :image="image"
            :eager="i < 3"
            :sizes="i === 0 ? '(min-width: 768px) 66vw, 90vw' : '(min-width: 768px) 33vw, 90vw'"
            class="size-full transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
          />
          <span v-if="i === 0" class="absolute bottom-4 left-4 rounded-full bg-ink/85 px-4 py-2 text-sm text-white">View {{ images.length === 1 ? 'photo' : `all ${images.length} photos` }}</span>
          <span v-if="i === 2 && more > 0" class="absolute inset-0 hidden items-center justify-center bg-ink/60 text-2xl font-medium text-white md:flex">+{{ more }} more</span>
        </button>
      </li>
    </ul>
    <PhotoLightbox ref="lightbox" v-model="index" :images="images" />
  </div>
</template>
