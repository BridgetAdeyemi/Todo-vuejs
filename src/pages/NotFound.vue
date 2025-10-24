<template>
  <div class="text-center py-12">
    <h1 class="text-4xl font-bold text-slate-900 mb-4">404</h1>
    <p class="text-slate-600 mb-6">Page not found</p>
    <RouterLink to="/" class="px-4 py-2 bg-cyan-800 text-white rounded hover:bg-cyan-900">
      Back to Home
    </RouterLink>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>
