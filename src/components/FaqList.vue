<script setup>
import { AccordionContent, AccordionHeader, AccordionItem, AccordionRoot, AccordionTrigger } from 'reka-ui'
import AppIcon from './AppIcon.vue'

defineProps({ items: { type: Array, required: true } }) // { question, answer }
</script>

<template>
  <AccordionRoot type="single" collapsible :default-value="items[0].question" class="border-b border-line">
    <AccordionItem v-for="item in items" :key="item.question" :value="item.question" class="border-t border-line">
      <AccordionHeader as="h3" class="!font-sans !font-medium">
        <AccordionTrigger class="group flex min-h-16 w-full cursor-pointer items-center justify-between gap-6 py-5 text-left text-lg transition-colors hover:text-accent">
          {{ item.question }}
          <span class="flex size-10 shrink-0 items-center justify-center rounded-full border border-gold text-accent transition-colors group-data-[state=open]:bg-gold group-data-[state=open]:text-ink">
            <AppIcon name="plus" class="size-4 transition-transform duration-300 group-data-[state=open]:rotate-45" />
          </span>
        </AccordionTrigger>
      </AccordionHeader>
      <AccordionContent class="faq overflow-hidden">
        <p class="max-w-2xl pr-14 pb-6 leading-relaxed text-muted">{{ item.answer }}</p>
      </AccordionContent>
    </AccordionItem>
  </AccordionRoot>
</template>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
  .faq[data-state='open'] {
    animation: open 0.3s ease-out;
  }
  .faq[data-state='closed'] {
    animation: open 0.25s ease-in reverse;
  }
}
@keyframes open {
  from {
    height: 0;
  }
  to {
    height: var(--reka-accordion-content-height);
  }
}
</style>
