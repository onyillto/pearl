<script setup>
import { computed } from 'vue'
import WhatsappIcon from './WhatsappIcon.vue'

const props = defineProps({
  to: { type: String, default: '' },
  href: { type: String, default: '' },
  whatsapp: { type: Boolean, default: false }, // WhatsApp links get the icon automatically
  submit: { type: Boolean, default: false },
  variant: { type: String, default: 'primary' }, // primary | outline
})

const variants = {
  primary: 'border-gold bg-gold text-ink hover:border-gold-light hover:bg-gold-light',
  outline: 'border-gold text-accent hover:bg-gold/15',
}

const tag = computed(() => (props.to ? 'RouterLink' : props.href ? 'a' : 'button'))
const attrs = computed(() => {
  if (props.to) return { to: props.to }
  if (!props.href) return { type: props.submit ? 'submit' : 'button' }
  return props.href.startsWith('http')
    ? { href: props.href, target: '_blank', rel: 'noopener' }
    : { href: props.href }
})
</script>

<template>
  <component
    :is="tag"
    v-bind="attrs"
    class="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full border px-6 py-3 text-center text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40"
    :class="variants[variant]"
  >
    <WhatsappIcon v-if="whatsapp || href.startsWith('https://wa.me/')" class="size-5 shrink-0" />
    <slot />
  </component>
</template>
