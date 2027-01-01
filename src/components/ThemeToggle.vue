<script setup>
import { theme, toggleTheme } from '@/lib/theme'
import AppIcon from './AppIcon.vue'
</script>

<template>
  <button
    type="button"
    class="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/25 text-accent transition-colors hover:border-gold hover:bg-gold hover:text-ink"
    :aria-label="theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'"
    @click="toggleTheme"
  >
    <AppIcon :name="theme === 'light' ? 'moon' : 'sun'" class="size-5" />
  </button>
</template>
