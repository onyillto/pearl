<!-- Sends a property request through WhatsApp. Shown on the homepage until listings exist; PropertySearch replaces it. -->
<script setup>
import { computed, reactive } from 'vue'
import { site, whatsappLink } from '@/data/site'
import BaseButton from './BaseButton.vue'
import SearchField from './SearchField.vue'
import SearchPanel from './SearchPanel.vue'

const tabs = [
  { value: 'Rent', label: 'Rent', icon: 'rent' },
  { value: 'Buy', label: 'Buy', icon: 'buy' },
  { value: 'Book a shortlet', label: 'Shortlet', icon: 'shortlet' },
]
// What is chosen at first.
const props = defineProps({ intent: { type: String, default: 'Rent' }, location: { type: String, default: 'Lagos' } })
const form = reactive({ intent: props.intent, location: props.location, type: 'Apartment', bedrooms: 'Any', budget: '' })

const link = computed(() =>
  whatsappLink(
    [
      'Hello Pearl, I am looking for a property.',
      `I want to: ${form.intent}`,
      `Location: ${form.location}`,
      `Property type: ${form.type}`,
      form.type !== 'Land' && `Bedrooms: ${form.bedrooms}`,
      form.budget.trim() && `Budget: ${form.budget.trim()}`,
    ]
      .filter(Boolean)
      .join('\n'),
  ),
)
</script>

<template>
  <SearchPanel v-model="form.intent" name="request" heading="Tell us what you are looking for" :tabs="tabs">
    <SearchField id="request-location" v-model="form.location" label="Location" icon="location" :options="site.locations" />
    <SearchField id="request-type" v-model="form.type" label="Property type" icon="type" :options="['Apartment', 'House', 'Land', 'Any']" />
    <SearchField v-if="form.type !== 'Land'" id="request-bedrooms" v-model="form.bedrooms" label="Bedrooms" icon="bedrooms" :options="['Any', '1', '2', '3', '4', '5 or more']" />
    <SearchField id="request-budget" v-model="form.budget" label="Budget (NGN)" icon="price" placeholder="Optional" />
    <BaseButton :href="link" class="min-h-16 whitespace-nowrap sm:col-span-2 lg:!flex-none">Ask on WhatsApp</BaseButton>
  </SearchPanel>
</template>
