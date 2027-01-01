<script setup>
import { statuses } from '@/lib/listings'
defineProps({ status: { type: String, required: true } })
</script>

<template>
  <span
    class="inline-block rounded-sm border px-2.5 py-1 text-xs font-medium"
    :class="status === 'available' ? 'border-gold bg-gold text-ink' : 'border-white bg-ink text-white'"
  >
    {{ statuses[status] }}
  </span>
</template>
