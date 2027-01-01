<!-- One catalogue filter. Dropdowns apply at once; price boxes apply on Enter or when left. -->
<script setup>
import SearchField from './SearchField.vue'

defineProps({
  id: { type: String, required: true },
  field: { type: Object, required: true }, // { key, label, icon, options or placeholder }
  value: { type: String, default: '' },
})
defineEmits(['change'])
</script>

<template>
  <SearchField
    v-if="field.options"
    :id="id"
    :label="field.label"
    :icon="field.icon"
    :options="field.options"
    :model-value="value"
    @update:model-value="(next) => $emit('change', next)"
  />
  <SearchField
    v-else
    :id="id"
    :label="field.label"
    :icon="field.icon"
    :placeholder="field.placeholder"
    inputmode="numeric"
    :model-value="value"
    @change="$emit('change', $event.target.value)"
  />
</template>
