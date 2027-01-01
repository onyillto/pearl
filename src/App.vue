<script setup>
import { onMounted } from 'vue'
import SiteHeader from '@/components/SiteHeader.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import WhatsappFloat from '@/components/WhatsappFloat.vue'
import { readTheme } from '@/lib/theme'

onMounted(readTheme)
</script>

<template>
  <a href="#main" class="sr-only z-50 bg-gold px-4 py-3 text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
    Skip to content
  </a>
  <div class="flex min-h-screen flex-col">
    <SiteHeader />
    <main id="main" tabindex="-1" class="flex-1 outline-none" :class="{ 'pt-20': $route.path !== '/' }">
      <!-- Keyed by path so each page starts fresh, while filter changes keep the page. -->
      <RouterView :key="$route.path" />
    </main>
    <SiteFooter />
    <WhatsappFloat />
  </div>
</template>
