<script setup>
import { computed } from 'vue'
import AppDatePicker from './AppDatePicker.vue'
import AppSelect from './AppSelect.vue'

const props = defineProps({
  id: { type: String, required: true },
  label: { type: String, required: true },
  as: { type: String, default: 'input' }, // input | select | date | textarea
  options: { type: Array, default: () => [] },
  error: { type: String, default: '' },
  optional: { type: Boolean, default: false },
})
defineOptions({ inheritAttrs: false })
const model = defineModel({ type: String, default: '' })

const control = computed(() => ({
  id: props.id,
  name: props.id,
  'aria-invalid': props.error ? 'true' : undefined,
  'aria-describedby': props.error ? `${props.id}-error` : undefined,
}))
</script>

<template>
  <div>
    <label :id="`${id}-label`" :for="id" class="mb-1.5 block text-sm font-medium">
      {{ label }} <span v-if="optional" class="font-normal text-muted">(optional)</span>
    </label>
    <AppSelect v-if="as === 'select'" v-bind="{ ...control, ...$attrs }" v-model="model" :options="options" class="field" />
    <AppDatePicker v-else-if="as === 'date'" v-bind="{ ...$attrs, 'aria-describedby': control['aria-describedby'] }" :id="id" v-model="model" :label="label" :label-id="`${id}-label`" />
    <textarea v-else-if="as === 'textarea'" v-model="model" v-bind="{ rows: 6, ...control, ...$attrs }" class="field" />
    <input v-else v-model="model" v-bind="{ type: 'text', ...control, ...$attrs }" class="field" />
    <p v-if="error" :id="`${id}-error`" class="mt-1.5 text-sm font-medium text-error">{{ error }}</p>
  </div>
</template>
