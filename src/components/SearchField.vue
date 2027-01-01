<!-- A field for SearchPanel, with its label inside the box. -->
<script setup>
import { computed, useAttrs } from 'vue'
import AppIcon from './AppIcon.vue'
import AppSelect from './AppSelect.vue'

defineProps({
  id: { type: String, required: true },
  label: { type: String, required: true },
  icon: { type: String, required: true },
  options: { type: Array, default: null }, // leave out for a text box
})
defineOptions({ inheritAttrs: false })
const attrs = useAttrs()
const inputAttrs = computed(() => ({ ...attrs, class: undefined }))
const model = defineModel({ type: String, default: '' })

const control = 'h-16 w-full rounded-2xl border border-muted/60 bg-page pt-6 pb-1 pl-11 text-base text-fg transition-colors hover:border-gold lg:text-sm'
</script>

<template>
  <div class="relative min-w-0" :class="$attrs.class">
    <AppIcon :name="icon" class="pointer-events-none absolute top-1/2 left-3.5 z-10 size-5 -translate-y-1/2 text-accent" />
    <label :for="id" class="pointer-events-none absolute top-2.5 left-11 z-10 text-xs whitespace-nowrap text-muted">{{ label }}</label>
    <AppSelect v-if="options" :id="id" v-model="model" :options="options" :class="control" />
    <input v-else :id="id" v-model="model" type="text" :name="id" v-bind="inputAttrs" :class="control" class="pr-3 placeholder:text-fg" />
  </div>
</template>
