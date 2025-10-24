<template>
  <div>
    <button
      @click="open = true"
      class="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition text-sm"
    >
      ✏️ Edit
    </button>

    <div v-if="open" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white rounded-lg shadow-lg p-6 w-96">
        <h2 class="text-xl font-bold text-slate-900 mb-4">Edit todo</h2>

        <form @submit.prevent="handleTodoUpdate" class="space-y-4">
          <input
            v-model="title"
            type="text"
            class="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />

          <select
            v-model="status"
            class="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
          >
            <option value="incomplete">Incomplete</option>
            <option value="completed">Completed</option>
          </select>

          <div class="flex justify-end gap-2">
            <button
              type="button"
              @click="open = false"
              class="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              class="px-4 py-2 bg-cyan-700 text-white rounded-lg hover:bg-cyan-800 transition"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  todo: {
    type: Object,
    required: true
  }
})

const open = ref(false)
const title = ref(props.todo.title)
const status = ref(props.todo.completed ? 'completed' : 'incomplete')

const emit = defineEmits(['edit-todo'])

const handleTodoUpdate = () => {
  emit('edit-todo', {
    ...props.todo,
    title: title.value,
    completed: status.value === 'completed'
  })
  open.value = false
}
</script>
