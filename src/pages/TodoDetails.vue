<template>
  <div class="space-y-6">
    <RouterLink
      to="/"
      class="inline-flex items-center gap-2 px-4 py-2 bg-cyan-800 text-white rounded hover:bg-cyan-900 transition"
    >
      ← Back to Todo List
    </RouterLink>

    <div v-if="isLoading && !todoDetails" class="bg-blue-50 border border-blue-200 rounded-lg p-4 text-blue-800">
      Loading Todo...
    </div>

    <div v-if="isError && !todoDetails" class="bg-red-50 border border-red-200 rounded-lg p-4 text-red-800">
      Failed to fetch todo details
    </div>

    <div v-if="!todoDetails && !isLoading && !isError" class="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-yellow-800">
      Todo not found
    </div>

    <div v-if="todoDetails" class="bg-white rounded-lg shadow-sm p-6 space-y-4">
      <h2 class="text-2xl font-bold text-slate-900">Todo Details</h2>
      
      <div class="space-y-3">
        <div class="flex items-center gap-2">
          <span class="font-semibold text-slate-700">ID:</span>
          <span class="text-slate-600">{{ todoDetails.id }}</span>
        </div>

        <div class="flex items-center gap-2">
          <span class="font-semibold text-slate-700">Title:</span>
          <span class="text-slate-600">{{ todoDetails.title }}</span>
        </div>

        <div class="flex items-center gap-2">
          <span class="font-semibold text-slate-700">Status:</span>
          <span
            :class="[
              'px-3 py-1 rounded-full text-sm font-medium',
              todoDetails.completed
                ? 'bg-green-100 text-green-800'
                : 'bg-yellow-100 text-yellow-800'
            ]"
          >
            {{ todoDetails.completed ? 'Completed' : 'Incomplete' }}
          </span>
        </div>

        <div class="flex items-center gap-2">
          <span class="font-semibold text-slate-700">User ID:</span>
          <span class="text-slate-600">{{ todoDetails.userId }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { fetchTodoId } from '../utils/api'
import { readLocalTodos } from '../utils/localTodo'

const route = useRoute()
const id = route.params.id

const todoDetails = ref(null)
const isLoading = ref(false)
const isError = ref(false)

onMounted(async () => {
  const localTodos = readLocalTodos()
  const localTodo = localTodos.find(todo => String(todo.id) === String(id))

  if (localTodo) {
    todoDetails.value = localTodo
    return
  }

  isLoading.value = true
  isError.value = false
  try {
    const data = await fetchTodoId(id)
    todoDetails.value = data
  } catch (error) {
    isError.value = true
    console.error('Failed to fetch todo details:', error)
  } finally {
    isLoading.value = false
  }
})
</script>
