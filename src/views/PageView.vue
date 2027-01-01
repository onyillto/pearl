<script setup>
import BaseButton from '@/components/BaseButton.vue'
import PageHero from '@/components/PageHero.vue'
import { site, whatsappLink } from '@/data/site'

defineProps({
  title: { type: String, required: true },
  intro: { type: String, required: true },
  action: { type: Object, default: () => ({ label: 'Chat on WhatsApp' }) },
})
</script>

<template>
  <PageHero photo="51" :title="title" :intro="intro" tall>
    <BaseButton :href="whatsappLink(action.message)">{{ action.label }}</BaseButton>
    <BaseButton :href="`tel:+${site.phoneIntl}`" variant="outline">Call {{ site.phone }}</BaseButton>
  </PageHero>
</template>
