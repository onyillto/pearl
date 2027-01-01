<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { navigation } from '@/data/site'
import BaseButton from './BaseButton.vue'
import BrandLogo from './BrandLogo.vue'
import ThemeToggle from './ThemeToggle.vue'

const route = useRoute()
const open = ref(false)
const toggle = ref(null)

// Keeps the parent item marked on nested pages such as /services/real-estate.
const isCurrent = (to) => route.path === to || (to !== '/' && route.path.startsWith(`${to}/`))

watch(() => route.fullPath, () => (open.value = false))

async function onKeydown(event) {
  if (event.key !== 'Escape' || !open.value) return
  open.value = false
  await nextTick()
  toggle.value?.focus()
}
onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <header class="theme-dark fixed top-3 right-(--scrollbar-width,0px) left-0 z-40 px-3 md:top-4">
    <div class="mx-auto flex max-w-xl items-center justify-between gap-2 rounded-full border border-white/15 bg-ink/70 light:bg-ink/90 py-2 pr-2 pl-4 backdrop-blur-md lg:w-fit lg:max-w-none lg:gap-4 lg:pl-5 xl:gap-8">
      <BrandLogo />

      <nav aria-label="Main" class="hidden lg:block">
        <ul class="flex gap-3.5 text-sm font-medium xl:gap-6">
          <li v-for="item in navigation" :key="item.to">
            <RouterLink
              :to="item.to"
              class="block py-2 whitespace-nowrap transition-colors hover:text-accent"
              :class="{ 'text-accent underline decoration-2 underline-offset-8': isCurrent(item.to) }"
            >
              {{ item.label }}
            </RouterLink>
          </li>
        </ul>
      </nav>

      <ThemeToggle class="ml-auto lg:ml-0" />
      <BaseButton to="/list-your-property" class="!hidden whitespace-nowrap lg:!inline-flex">List Your Property</BaseButton>

      <button
        ref="toggle"
        type="button"
        class="min-h-11 rounded-full bg-gold px-5 text-sm font-medium text-ink lg:hidden"
        :aria-expanded="open"
        aria-controls="mobile-menu"
        @click="open = !open"
      >
        {{ open ? 'Close' : 'Menu' }}
      </button>
    </div>

    <nav
      v-show="open"
      id="mobile-menu"
      aria-label="Mobile"
      class="mx-auto mt-2 max-h-[calc(100dvh-6.5rem)] max-w-xl overflow-y-auto rounded-3xl border border-white/15 bg-ink p-5 lg:hidden"
    >
      <ul>
        <li v-for="item in navigation" :key="item.to" class="border-b border-line">
          <RouterLink :to="item.to" class="block py-3.5" :class="{ 'font-semibold text-accent': isCurrent(item.to) }" @click="open = false">
            {{ item.label }}
          </RouterLink>
        </li>
      </ul>
      <BaseButton to="/list-your-property" class="mt-5 w-full" @click="open = false">List Your Property</BaseButton>
    </nav>
  </header>
</template>
