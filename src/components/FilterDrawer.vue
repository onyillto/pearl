<!-- Every filter in one place: a sheet from the bottom on phones, a side drawer on wide screens. -->
<script setup>
import { DialogClose, DialogContent, DialogOverlay, DialogPortal, DialogRoot, DialogTitle, DialogTrigger } from 'reka-ui'
import AppIcon from './AppIcon.vue'
import BaseButton from './BaseButton.vue'
import FilterField from './FilterField.vue'

defineProps({
  fields: { type: Array, required: true },
  filters: { type: Object, required: true },
  activeCount: { type: Number, required: true },
  resultCount: { type: Number, required: true },
})
defineEmits(['change', 'clear'])
</script>

<template>
  <DialogRoot>
    <DialogTrigger
      class="flex min-h-16 w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-gold px-7 text-sm font-medium whitespace-nowrap text-ink transition-colors hover:bg-gold-light"
    >
      <AppIcon name="filters" class="size-5" />
      All filters
      <span v-if="activeCount" class="flex size-6 items-center justify-center rounded-full bg-ink text-xs text-white">{{ activeCount }}<span class="sr-only"> active</span></span>
    </DialogTrigger>
    <DialogPortal>
      <DialogOverlay class="fixed inset-0 z-50 bg-black/70 transition-opacity duration-300 starting:opacity-0" />
      <DialogContent
        :aria-describedby="undefined"
        class="fixed inset-x-0 bottom-0 z-50 flex max-h-[88dvh] flex-col rounded-t-[1.75rem] border border-panel-edge bg-panel text-fg outline-none transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none max-lg:starting:translate-y-full lg:inset-y-4 lg:right-4 lg:left-auto lg:max-h-none lg:w-[27rem] lg:rounded-[1.75rem] lg:starting:translate-x-[110%]"
      >
        <div class="flex items-center justify-between px-5 pt-5 pb-3 md:px-6">
          <DialogTitle class="text-3xl">All filters</DialogTitle>
          <DialogClose aria-label="Close filters" class="flex size-11 cursor-pointer items-center justify-center rounded-full border border-panel-edge transition-colors hover:border-gold hover:text-accent">
            <AppIcon name="close" class="size-5" />
          </DialogClose>
        </div>
        <div class="grid flex-1 content-start gap-3 overflow-y-auto px-5 py-2 md:px-6">
          <FilterField v-for="field in fields" :id="`all-${field.key}`" :key="field.key" :field="field" :value="filters[field.key]" @change="(value) => $emit('change', field, value)" />
        </div>
        <div class="flex gap-3 border-t border-line p-5 md:px-6">
          <BaseButton v-if="activeCount" variant="outline" @click="$emit('clear')">Clear all</BaseButton>
          <DialogClose as-child>
            <BaseButton class="flex-1">Show {{ resultCount }} {{ resultCount === 1 ? 'listing' : 'listings' }}</BaseButton>
          </DialogClose>
        </div>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>
