<template>
  <div class="bg-white rounded-lg shadow-sm p-4 flex items-center justify-between hover:shadow-md transition">
    <div class="flex-1">
      <RouterLink
        :to="`/todo/${todo.id}`"
        class="text-lg font-semibold text-cyan-700 hover:text-cyan-900 hover:underline"
      >
        {{ todo.title }}
      </RouterLink>
      <div class="flex items-center gap-2 mt-2">
        <span
          :class="[
            'text-xs px-2 py-1 rounded-full font-medium',
            todo.completed
              ? 'bg-green-100 text-green-800'
              : 'bg-yellow-100 text-yellow-800'
          ]"
        >
          {{ todo.completed ? 'completed' : 'incomplete' }}
        </span>
        <span v-if="todo.local" class="text-xs px-2 py-1 bg-blue-100 text-blue-800 rounded-full">
          (local)
        </span>
      </div>
    </div>

    <div class="flex items-center gap-2">
      <EditTodoModal :todo="todo" @edit-todo="$emit('edit-todo', $event)" />
      <DeleteConfirm @delete="$emit('delete-todo', todo.id)" />
    </div>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import EditTodoModal from './EditTodoModal.vue'
import DeleteConfirm from './DeleteConfirm.vue'

defineProps({
  todo: {
    type: Object,
    required: true
  }
})

defineEmits(['edit-todo', 'delete-todo'])
</script>
