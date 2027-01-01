<!-- The homepage search panel: raised tabs joined to a rounded bar of fields. -->
<script setup>
import { RadioGroupItem, RadioGroupRoot } from 'reka-ui'
import AppIcon from './AppIcon.vue'

defineProps({
  name: { type: String, required: true },
  heading: { type: String, required: true },
  tabsLabel: { type: String, default: 'I want to' },
  tabs: { type: Array, required: true }, // { value, label, icon }
})
const tab = defineModel({ type: String, required: true })
</script>

<template>
  <section class="shell relative z-10" :aria-labelledby="`${name}-heading`">
    <h2 :id="`${name}-heading`" class="sr-only">{{ heading }}</h2>

    <RadioGroupRoot v-model="tab" :aria-label="tabsLabel" orientation="horizontal" class="relative z-10 -mb-px flex w-fit gap-1 rounded-t-[1.75rem] border border-b-0 border-panel-edge bg-panel px-3 pt-3">
      <RadioGroupItem
        v-for="item in tabs"
        :key="item.value"
        :value="item.value"
        class="flex min-h-12 cursor-pointer items-center gap-2 rounded-full px-3.5 text-sm font-medium transition-colors hover:text-accent focus-visible:outline-fg data-[state=checked]:bg-gold data-[state=checked]:text-ink min-[22.5rem]:px-5 sm:px-6"
      >
        <AppIcon :name="item.icon" class="hidden size-5 sm:block" />
        {{ item.label }}
      </RadioGroupItem>
      <!-- The inward curve where the tabs meet the bar. -->
      <span class="panel-curve absolute bottom-0 left-full size-6" aria-hidden="true" />
    </RadioGroupRoot>

    <div class="grid gap-3 rounded-[1.75rem] rounded-tl-none border border-panel-edge bg-panel p-3 shadow-2xl shadow-black/50 light:shadow-black/15 sm:grid-cols-2 lg:flex lg:*:flex-1">
      <slot />
    </div>
  </section>
</template>
