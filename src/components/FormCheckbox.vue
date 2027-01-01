<script setup>
import { CheckboxIndicator, CheckboxRoot } from 'reka-ui'
import AppIcon from './AppIcon.vue'

defineProps({ id: { type: String, required: true }, error: { type: String, default: '' } })
const model = defineModel({ type: Boolean, default: false })
</script>

<template>
  <div>
    <div class="flex items-start gap-3">
      <CheckboxRoot
        :id="id"
        v-model="model"
        required
        class="mt-0.5 flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-md border border-muted bg-page text-ink transition-colors hover:border-gold focus-visible:outline-fg data-[state=checked]:border-gold data-[state=checked]:bg-gold"
        :aria-invalid="error ? 'true' : undefined"
        :aria-describedby="error ? `${id}-error` : undefined"
      >
        <CheckboxIndicator><AppIcon name="check" class="size-4 stroke-3" /></CheckboxIndicator>
      </CheckboxRoot>
      <label :for="id" class="cursor-pointer text-sm leading-relaxed"><slot /></label>
    </div>
    <p v-if="error" :id="`${id}-error`" class="mt-1.5 text-sm font-medium text-error">{{ error }}</p>
  </div>
</template>
