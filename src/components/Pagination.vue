<template>
  <div class="flex justify-center items-center gap-2">
    <button
      @click="$emit('page-change', currentPage - 1)"
      :disabled="currentPage === 1"
      class="px-4 py-2 bg-slate-200 text-slate-900 rounded hover:bg-slate-300 disabled:opacity-50 disabled:cursor-not-allowed transition"
    >
      Previous
    </button>

    <div class="flex gap-1">
      <button
        v-for="page in visiblePages"
        :key="page"
        @click="$emit('page-change', page)"
        :class="[
          'px-3 py-2 rounded transition',
          page === currentPage
            ? 'bg-cyan-700 text-white'
            : 'bg-slate-200 text-slate-900 hover:bg-slate-300'
        ]"
      >
        {{ page }}
      </button>
    </div>

    <button
      @click="$emit('page-change', currentPage + 1)"
      :disabled="currentPage === totalPages"
      class="px-4 py-2 bg-slate-200 text-slate-900 rounded hover:bg-slate-300 disabled:opacity-50 disabled:cursor-not-allowed transition"
    >
      Next
    </button>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  currentPage: {
    type: Number,
    required: true
  },
  totalPages: {
    type: Number,
    required: true
  }
})

const visiblePages = computed(() => {
  const pages = []
  const start = Math.max(1, props.currentPage - 2)
  const end = Math.min(props.totalPages, props.currentPage + 2)

  for (let i = start; i <= end; i++) {
    pages.push(i)
  }
  return pages
})

defineEmits(['page-change'])
</script>
