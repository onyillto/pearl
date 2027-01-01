<script setup>
import { DialogClose, DialogContent, DialogPortal, DialogRoot, DialogTitle } from 'reka-ui'
import { computed, ref } from 'vue'
import ListingImage from './ListingImage.vue'

const props = defineProps({ images: { type: Array, required: true } })
const index = defineModel({ type: Number, default: 0 })
const isOpen = ref(false)
const current = computed(() => props.images[index.value])
const move = (step) => (index.value = (index.value + step + props.images.length) % props.images.length)
const control = 'min-h-11 cursor-pointer rounded-full border border-gold px-5 text-sm font-medium text-accent hover:bg-gold/15'

// Closing returns focus to the photo that opened the viewer.
let opener = null
function open() {
  opener = document.activeElement
  isOpen.value = true
}
function restoreFocus(event) {
  event.preventDefault()
  opener?.focus()
}
defineExpose({ open })
</script>

<template>
  <DialogRoot v-model:open="isOpen">
    <DialogPortal>
      <DialogContent
        :aria-describedby="undefined"
        class="theme-dark fixed inset-0 z-50 flex flex-col gap-4 bg-ink p-4 text-white outline-none"
        @close-auto-focus="restoreFocus"
        @keydown.left.prevent="move(-1)"
        @keydown.right.prevent="move(1)"
      >
        <DialogTitle class="sr-only">Photos</DialogTitle>
        <div class="flex items-center justify-between">
          <p aria-live="polite" class="text-sm">Photo {{ index + 1 }} of {{ images.length }}</p>
          <DialogClose :class="control">Close</DialogClose>
        </div>
        <ListingImage :image="current" eager class="min-h-0 w-full flex-1 !bg-transparent !object-contain" />
        <div v-if="images.length > 1" class="flex justify-center gap-3">
          <button type="button" :class="control" @click="move(-1)">Previous</button>
          <button type="button" :class="control" @click="move(1)">Next</button>
        </div>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>
