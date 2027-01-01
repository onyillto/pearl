<script setup>
import { computed, reactive, watch } from 'vue'
import { useRouter } from 'vue-router'
import { basePath, distinct, publicListings } from '@/lib/listings'
import BaseButton from './BaseButton.vue'
import SearchField from './SearchField.vue'
import AppIcon from './AppIcon.vue'
import SearchPanel from './SearchPanel.vue'

const router = useRouter()
const tabs = [
  { value: 'rent', label: 'Rent', icon: 'rent' },
  { value: 'sale', label: 'Buy', icon: 'buy' },
  { value: 'shortlet', label: 'Shortlet', icon: 'shortlet' },
].filter((tab) => publicListings.some((item) => item.intent === tab.value))

const form = reactive({ intent: tabs[0].value, city: '', type: '', bedrooms: '', max: '' })
const matching = computed(() => publicListings.filter((item) => item.intent === form.intent))
const options = (field, any) => [{ value: '', label: any }, ...distinct(matching.value, field)]
const mostBedrooms = computed(() => Math.max(0, ...matching.value.map((item) => item.bedrooms ?? 0)))
const bedroomOptions = computed(() => [
  { value: '', label: 'Any' },
  ...Array.from({ length: mostBedrooms.value }, (_, i) => ({ value: String(i + 1), label: `${i + 1} or more` })),
])

// A choice left over from another tab may no longer be offered.
watch(
  () => form.intent,
  () => {
    if (!distinct(matching.value, 'city').includes(form.city)) form.city = ''
    if (!distinct(matching.value, 'type').includes(form.type)) form.type = ''
    if (Number(form.bedrooms) > mostBedrooms.value) form.bedrooms = ''
  },
)

function search() {
  const shortlet = form.intent === 'shortlet'
  const max = form.max.replace(/\D/g, '')
  const query = {}
  if (!shortlet) query.intent = form.intent
  if (form.city) query.city = form.city
  if (!shortlet && form.type) query.type = form.type
  if (form.bedrooms) query.bedrooms = form.bedrooms
  if (max) query.max = max
  router.push({ path: basePath(shortlet ? 'shortlet' : 'property'), query })
}
</script>

<template>
  <form @submit.prevent="search">
    <SearchPanel v-model="form.intent" name="search" heading="Search properties" :tabs="tabs">
      <SearchField id="search-city" v-model="form.city" label="Location" icon="location" :options="options('city', 'Any location')" />
      <SearchField v-if="form.intent !== 'shortlet'" id="search-type" v-model="form.type" label="Property type" icon="type" :options="options('type', 'Any type')" />
      <SearchField id="search-bedrooms" v-model="form.bedrooms" label="Bedrooms" icon="bedrooms" :options="bedroomOptions" />
      <SearchField id="search-max" v-model="form.max" :label="form.intent === 'shortlet' ? 'Highest rate (NGN)' : 'Highest price (NGN)'" icon="price" placeholder="No limit" inputmode="numeric" />
      <BaseButton submit class="min-h-16 sm:col-span-2 lg:!flex-none lg:px-9">
        <AppIcon name="search" class="size-5" />
        Search
      </BaseButton>
    </SearchPanel>
  </form>
</template>
