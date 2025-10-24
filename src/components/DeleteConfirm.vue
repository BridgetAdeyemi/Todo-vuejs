<template>
  <div>
    <button
      @click="open = true"
      class="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition text-sm"
    >
      🗑️ Delete
    </button>

    <div v-if="open" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white rounded-lg shadow-lg p-6 w-96">
        <h2 class="text-xl font-bold text-slate-900 mb-4">Delete this todo?</h2>

        <div class="flex justify-end gap-2">
          <button
            @click="open = false"
            class="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg transition"
          >
            No
          </button>
          <button
            @click="confirmDelete"
            class="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
          >
            Yes
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const open = ref(false)
const emit = defineEmits(['delete'])

const confirmDelete = () => {
  emit('delete')
  open.value = false
}
</script>
