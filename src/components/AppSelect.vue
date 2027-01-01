<!-- Dropdown used everywhere on the site. Attributes, including class, go to the button that opens it. -->
<script setup>
import {
  SelectContent, SelectItem, SelectItemIndicator, SelectItemText, SelectPortal, SelectRoot,
  SelectScrollDownButton, SelectScrollUpButton, SelectTrigger, SelectViewport,
} from 'reka-ui'
import { computed } from 'vue'
import AppIcon from './AppIcon.vue'

const props = defineProps({ options: { type: Array, required: true } }) // strings or { value, label }
defineOptions({ inheritAttrs: false })
const model = defineModel({ type: String, default: '' })

// The library does not accept an empty value, which our "Any" options use.
const ANY = '__any'
const items = computed(() => props.options.map((o) => ({ value: (o.value ?? o) || ANY, label: o.label ?? o })))
const selected = computed({ get: () => model.value || ANY, set: (value) => (model.value = value === ANY ? '' : value) })
const label = computed(() => items.value.find((item) => item.value === selected.value)?.label ?? 'Choose')
</script>

<template>
  <SelectRoot v-model="selected">
    <SelectTrigger v-bind="$attrs" class="group relative flex cursor-pointer items-center pr-10 text-left data-[state=open]:border-gold">
      <span class="truncate">{{ label }}</span>
      <AppIcon name="chevron" class="absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-accent transition-transform group-data-[state=open]:rotate-180" />
    </SelectTrigger>
    <SelectPortal>
      <SelectContent position="popper" :side-offset="8" :collision-padding="12" class="popup min-w-(--reka-select-trigger-width) p-1.5">
        <SelectScrollUpButton class="flex h-7 items-center justify-center text-accent"><AppIcon name="chevron" class="size-4 rotate-180" /></SelectScrollUpButton>
        <SelectViewport class="max-h-[min(20rem,calc(var(--reka-select-content-available-height)-1rem))]">
          <SelectItem
            v-for="item in items"
            :key="item.value"
            :value="item.value"
            class="relative flex min-h-11 cursor-pointer items-center rounded-xl py-2 pr-10 pl-3.5 text-sm outline-none select-none data-highlighted:bg-gold data-highlighted:text-ink data-[state=checked]:font-medium data-[state=checked]:not-data-highlighted:text-accent"
          >
            <SelectItemText>{{ item.label }}</SelectItemText>
            <SelectItemIndicator class="absolute right-3"><AppIcon name="check" class="size-4" /></SelectItemIndicator>
          </SelectItem>
        </SelectViewport>
        <SelectScrollDownButton class="flex h-7 items-center justify-center text-accent"><AppIcon name="chevron" class="size-4" /></SelectScrollDownButton>
      </SelectContent>
    </SelectPortal>
  </SelectRoot>
</template>
