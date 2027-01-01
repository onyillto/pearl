<script setup>
import { photo } from '@/data/photos'

defineProps({
  id: { type: String, required: true },
  sizes: { type: String, default: '(min-width: 1024px) 50vw, 100vw' },
  eager: { type: Boolean, default: false },
})
</script>

<template>
  <img
    :src="photo(id).src"
    :srcset="photo(id).srcset"
    :sizes="sizes"
    :alt="photo(id).alt"
    :loading="eager ? 'eager' : 'lazy'"
    :fetchpriority="eager ? 'high' : undefined"
    decoding="async"
    class="bg-line object-cover"
  />
</template>
