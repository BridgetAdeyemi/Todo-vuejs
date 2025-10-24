<template>
  <div>
    <button
      @click="open = true"
      class="px-4 py-2 bg-cyan-700 text-white rounded-lg hover:bg-cyan-800 transition flex items-center gap-2"
    >
      + Add Todo
    </button>

    <div v-if="open" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white rounded-lg shadow-lg p-6 w-96">
        <h2 class="text-xl font-bold text-slate-900 mb-4">Add new todo</h2>

        <form @submit.prevent="handleTodoSubmit" class="space-y-4">
          <input
            v-model="title"
            type="text"
            placeholder="Enter todo title"
            autofocus
            class="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />

          <div class="flex justify-end gap-2">
            <button
              type="button"
              @click="open = false"
              class="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              class="px-4 py-2 bg-cyan-700 text-white rounded-lg hover:bg-cyan-800 transition"
            >
              Add
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const open = ref(false)
const title = ref('')

const emit = defineEmits(['add-todo'])

const handleTodoSubmit = () => {
  if (!title.value.trim()) return

  emit('add-todo', {
    id: Date.now(),
    title: title.value,
    completed: false,
    local: true
  })

  title.value = ''
  open.value = false
}
</script>
