<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  image: { type: Object, default: undefined },
  eager: { type: Boolean, default: false },
  sizes: { type: String, default: '100vw' },
})
const failed = ref(false)
watch(() => props.image?.src, () => (failed.value = false))
</script>

<template>
  <img
    v-if="image && !failed"
    :src="image.src"
    :srcset="image.srcset"
    :sizes="image.srcset && sizes"
    :alt="image.alt"
    :loading="eager ? 'eager' : 'lazy'"
    decoding="async"
    class="bg-line object-cover"
    @error="failed = true"
  />
  <div v-else class="flex items-center justify-center bg-line p-4 text-center text-sm">Photo not available</div>
</template>
