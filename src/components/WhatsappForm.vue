<!-- Validates a form, then opens WhatsApp with the message filled in. Nothing is stored. -->
<script setup>
import { nextTick, ref } from 'vue'
import { whatsappLink } from '@/data/site'
import BaseButton from './BaseButton.vue'

const props = defineProps({
  heading: { type: String, required: true },
  validate: { type: Function, required: true }, // returns { fieldId: error or '' }, in field order
  message: { type: Function, required: true }, // returns an array of lines; false ones are dropped
})

const errors = ref({})
const link = ref('')
const confirmation = ref(null)

async function submit() {
  errors.value = props.validate()
  const firstInvalid = Object.keys(errors.value).find((id) => errors.value[id])
  if (firstInvalid) {
    document.getElementById(firstInvalid)?.focus()
    return
  }
  link.value = whatsappLink(props.message().filter((line) => line !== false).join('\n'))
  window.open(link.value, '_blank', 'noopener')
  await nextTick()
  confirmation.value?.focus()
}
</script>

<template>
  <div v-if="link" ref="confirmation" tabindex="-1" role="status" class="outline-none">
    <h2 class="text-3xl">One more step: press send in WhatsApp</h2>
    <p class="mt-3 leading-relaxed text-muted">
      Your message is ready in WhatsApp. Pearl will only receive it after you send it there. If WhatsApp did not open, use
      the button below.
    </p>
    <slot name="after" />
    <div class="mt-6 flex flex-wrap gap-3">
      <BaseButton :href="link">Open WhatsApp</BaseButton>
      <BaseButton variant="outline" @click="link = ''">Edit message</BaseButton>
    </div>
  </div>

  <form v-else novalidate class="grid gap-5" @submit.prevent="submit">
    <h2 class="text-3xl">{{ heading }}</h2>
    <slot :errors="errors" />
    <p class="text-sm text-muted">This opens WhatsApp with your message filled in. This website does not store it.</p>
    <BaseButton submit whatsapp class="justify-self-start">Continue in WhatsApp</BaseButton>
  </form>
</template>
