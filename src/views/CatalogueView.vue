<script setup>
import { computed, nextTick, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppIcon from '@/components/AppIcon.vue'
import BaseButton from '@/components/BaseButton.vue'
import FilterDrawer from '@/components/FilterDrawer.vue'
import FilterField from '@/components/FilterField.vue'
import ListingCard from '@/components/ListingCard.vue'
import PageHero from '@/components/PageHero.vue'
import PropertyRequest from '@/components/PropertyRequest.vue'
import SearchField from '@/components/SearchField.vue'
import SearchPanel from '@/components/SearchPanel.vue'
import SitePhoto from '@/components/SitePhoto.vue'
import { whatsappLink } from '@/data/site'
import { distinct, filterListings, formatNaira, pageSize, publicListings, sorts, statuses } from '@/lib/listings'

const props = defineProps({ category: { type: String, required: true } })

const isShortlet = props.category === 'shortlet'
const copy = isShortlet
  ? {
      title: 'Shortlets',
      intro: 'Comfortable short stays in Lagos and Abuja. Send an enquiry and our team will check your dates.',
      empty: 'No shortlets are published here yet. Send us your dates and preferred area.',
      action: 'Ask about a shortlet',
      message: 'Hello Pearl, I am looking for a shortlet.',
    }
  : {
      title: 'Properties',
      intro: 'Apartments, homes and other property to rent or buy.',
      empty: 'No properties are published here yet. Tell us what you are looking for.',
      action: 'Describe your ideal property',
      message: 'Hello Pearl, I am looking for a property to rent or buy.',
    }

const route = useRoute()
const router = useRouter()
const all = publicListings.filter((item) => item.category === props.category)
const resultsHeading = ref(null)

// The page address holds the filters, so results can be shared and the back button works.
const filters = computed(() =>
  Object.fromEntries(Object.entries(route.query).map(([key, value]) => [key, String([value].flat()[0] ?? '')])),
)
const results = computed(() => filterListings(all, filters.value))
const pages = computed(() => Math.max(1, Math.ceil(results.value.length / pageSize)))
const page = computed(() => Math.min(pages.value, Math.max(1, Math.trunc(Number(filters.value.page)) || 1)))
const visible = computed(() => results.value.slice((page.value - 1) * pageSize, page.value * pageSize))
const hasFilters = computed(() => Object.keys(route.query).some((key) => !['sort', 'page'].includes(key)))

function update(changes) {
  const query = { ...route.query, page: undefined, ...changes }
  router.push({ query: Object.fromEntries(Object.entries(query).filter(([, value]) => value)) })
}
async function goToPage(number) {
  update({ page: number > 1 ? String(number) : '' })
  await nextTick()
  resultsHeading.value?.focus()
  resultsHeading.value?.scrollIntoView({ block: 'start' })
}

const choices = (field, any, items = all) => [{ value: '', label: any }, ...distinct(items, field)]
const atLeast = (field) => {
  const max = Math.max(0, ...all.map((item) => item[field] ?? 0))
  return [{ value: '', label: 'Any' }, ...Array.from({ length: max }, (_, i) => ({ value: String(i + 1), label: `${i + 1} or more` }))]
}

const fields = computed(() => {
  const inCity = filters.value.city ? all.filter((item) => item.city === filters.value.city) : all
  const used = new Set(all.map((item) => item.status))
  return [
    { key: 'city', label: 'City', icon: 'location', options: choices('city', 'Any city') },
    { key: 'neighbourhood', label: 'Neighbourhood', icon: 'location', options: choices('neighbourhood', 'Any neighbourhood', inCity) },
    !isShortlet && { key: 'type', label: 'Property type', icon: 'type', options: choices('type', 'Any type') },
    isShortlet && { key: 'guests', label: 'Guests', icon: 'guests', options: atLeast('guests') },
    { key: 'bedrooms', label: 'Bedrooms', icon: 'bedrooms', options: atLeast('bedrooms') },
    !isShortlet && { key: 'bathrooms', label: 'Bathrooms', icon: 'bathrooms', options: atLeast('bathrooms') },
    { key: 'min', label: isShortlet ? 'Lowest rate (NGN)' : 'Lowest price (NGN)', icon: 'price', placeholder: 'No minimum' },
    { key: 'max', label: isShortlet ? 'Highest rate (NGN)' : 'Highest price (NGN)', icon: 'price', placeholder: 'No limit' },
    isShortlet && { key: 'amenity', label: 'Amenity', icon: 'amenity', options: choices('amenities', 'Any amenity') },
    {
      key: 'status',
      label: 'Availability',
      icon: 'status',
      options: [
        { value: '', label: 'Available' },
        ...Object.keys(statuses).filter((key) => key !== 'available' && used.has(key)).map((value) => ({ value, label: statuses[value] })),
        { value: 'any', label: 'Any status' },
      ],
    },
  ].filter((field) => field && (!field.options || field.options.length > 1))
})

// Properties are split by rent or buy, and shortlets by city. Both use the tabs on the panel.
const tabs = isShortlet
  ? {
      key: 'city',
      label: 'City',
      items: [{ value: 'all', label: 'All', icon: 'shortlet' }, ...distinct(all, 'city').map((city) => ({ value: city, label: city, icon: 'location' }))],
    }
  : {
      key: 'intent',
      label: 'Rent or buy',
      items: [
        { value: 'all', label: 'All', icon: 'type' },
        { value: 'rent', label: 'Rent', icon: 'rent' },
        { value: 'sale', label: 'Buy', icon: 'buy' },
      ],
    }
const tab = computed({
  get: () => (tabs.items.some((item) => item.value === filters.value[tabs.key]) ? filters.value[tabs.key] : 'all'),
  set: (value) => setFilter({ key: tabs.key, options: [] }, value === 'all' ? '' : value),
})
const mainFields = computed(() =>
  (isShortlet ? ['neighbourhood', 'guests', 'bedrooms', 'max'] : ['city', 'type', 'bedrooms', 'max'])
    .map((key) => fields.value.find((field) => field.key === key))
    .filter(Boolean),
)

// The filters in use, shown as tags that can be removed one by one. The tabs already show theirs.
const active = computed(() =>
  fields.value
    .filter((field) => filters.value[field.key] && field.key !== tabs.key)
    .map((field) => {
      const value = filters.value[field.key]
      const choice = field.options?.find((option) => option.value === value)?.label ?? value
      const text = field.options
        ? ['bedrooms', 'bathrooms', 'guests'].includes(field.key) ? `${field.label}: ${choice}` : choice
        : `${field.key === 'min' ? 'From' : 'Up to'} ${formatNaira(Number(value) || 0)}`
      return { field, text }
    }),
)
const clear = () => router.push({ query: {} })

function setFilter(field, value) {
  const clean = field.options ? value : value.replace(/\D/g, '')
  update({ [field.key]: clean, ...(field.key === 'city' && { neighbourhood: '' }) })
}
</script>

<template>
  <PageHero :photo="isShortlet ? '12' : '63'" :title="copy.title" :intro="all.length ? copy.intro : copy.empty">
    <!-- Room for the panel that overlaps the banner. -->
    <template #bottom><div class="h-20" /></template>
  </PageHero>

  <template v-if="!all.length">
    <PropertyRequest :intent="isShortlet ? 'Book a shortlet' : 'Rent'" class="-mt-24" />
    <section class="shell py-20 md:py-28" aria-labelledby="inside-heading">
      <div class="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
        <h2 id="inside-heading" class="text-4xl leading-none md:text-6xl">Take a look inside</h2>
        <RouterLink to="/gallery" class="text-link">View the gallery</RouterLink>
      </div>
      <ul class="mt-10 grid grid-cols-2 gap-3 md:h-[30rem] md:grid-cols-[2fr_1fr_1fr] md:gap-4">
        <li v-for="id in isShortlet ? ['44', '22', '23'] : ['50', '03', '06']" :key="id" v-reveal class="overflow-hidden rounded-[1.5rem] max-md:first:col-span-2">
          <SitePhoto :id="id" sizes="(min-width: 768px) 50vw, 100vw" class="aspect-[4/3] size-full transition-transform duration-700 hover:scale-105 motion-reduce:transition-none" />
        </li>
      </ul>
    </section>
  </template>

  <template v-else>
    <SearchPanel v-model="tab" name="filter" heading="Filter listings" :tabs-label="tabs.label" :tabs="tabs.items" class="-mt-24">
      <!-- Phones show the first filter; the drawer holds them all. -->
      <div v-for="(field, index) in mainFields" :key="field.key" :class="{ 'max-lg:hidden': index > 0 }">
        <FilterField :id="`filter-${field.key}`" :field="field" :value="filters[field.key]" @change="(value) => setFilter(field, value)" />
      </div>
      <div class="lg:!flex-none">
        <FilterDrawer
          :fields="fields"
          :filters="filters"
          :active-count="active.length"
          :result-count="results.length"
          @change="setFilter"
          @clear="clear"
        />
      </div>
    </SearchPanel>

    <section class="shell pt-12 pb-20 md:pt-16 md:pb-28" aria-labelledby="results-heading">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <h2 id="results-heading" ref="resultsHeading" tabindex="-1" class="scroll-mt-28 text-4xl leading-none outline-none md:text-5xl" aria-live="polite">
          {{ results.length }} {{ results.length === 1 ? 'listing' : 'listings' }}
        </h2>
        <SearchField
          id="sort"
          class="w-full sm:w-60"
          label="Sort by"
          icon="filters"
          :options="sorts"
          :model-value="filters.sort || 'newest'"
          @update:model-value="(value) => update({ sort: value === 'newest' ? '' : value })"
        />
      </div>

      <ul v-if="active.length" aria-label="Filters in use" class="mt-5 flex flex-wrap gap-2">
        <li v-for="item in active" :key="item.field.key">
          <button
            type="button"
            class="flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-panel-edge bg-panel pr-3 pl-4 text-sm transition-colors hover:border-gold"
            :aria-label="`Remove filter: ${item.text}`"
            @click="setFilter(item.field, '')"
          >
            {{ item.text }}<AppIcon name="close" class="size-4 text-accent" />
          </button>
        </li>
        <li>
          <button type="button" class="min-h-10 cursor-pointer px-3 text-sm font-medium text-accent underline underline-offset-4" @click="clear">Clear all</button>
        </li>
      </ul>

      <ul v-if="visible.length" class="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <li v-for="listing in visible" :key="listing.reference" v-reveal>
          <ListingCard :listing="listing" heading="h3" />
        </li>
      </ul>
      <div v-else class="mt-8 rounded-[1.75rem] border border-line bg-panel px-6 py-14 text-center md:py-20">
        <p class="font-display text-3xl font-semibold md:text-4xl">Nothing matches these filters</p>
        <p class="mx-auto mt-3 max-w-md leading-relaxed text-muted">Try removing one, or tell us what you need and our team can help you look.</p>
        <div class="mt-7 flex flex-wrap justify-center gap-3">
          <BaseButton v-if="hasFilters" @click="clear">Clear filters</BaseButton>
          <BaseButton :href="whatsappLink(copy.message)" variant="outline">{{ copy.action }}</BaseButton>
        </div>
      </div>

      <nav v-if="pages > 1" aria-label="Pages" class="mt-12 flex items-center justify-between gap-4">
        <BaseButton variant="outline" :disabled="page === 1" @click="goToPage(page - 1)">Previous</BaseButton>
        <span class="text-sm">Page {{ page }} of {{ pages }}</span>
        <BaseButton variant="outline" :disabled="page === pages" @click="goToPage(page + 1)">Next</BaseButton>
      </nav>
    </section>
  </template>
</template>
