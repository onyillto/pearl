<script setup>
defineProps({
  parent: { type: Object, required: true }, // { label, to }
  current: { type: String, required: true },
})
</script>

<template>
  <nav aria-label="Breadcrumb" class="text-sm text-muted">
    <ol class="flex flex-wrap items-center gap-x-2">
      <li><RouterLink to="/" class="inline-block py-2 underline underline-offset-4">Home</RouterLink></li>
      <li aria-hidden="true">/</li>
      <li><RouterLink :to="parent.to" class="inline-block py-2 underline underline-offset-4">{{ parent.label }}</RouterLink></li>
      <li aria-hidden="true">/</li>
      <li aria-current="page">{{ current }}</li>
    </ol>
  </nav>
</template>
