<template>
  <div class="space-y-6">
    <!-- Header with Add Button -->
    <div class="flex justify-between items-center">
      <div>
        <h2 class="text-2xl font-bold text-slate-900">Todo List</h2>
        <p class="text-slate-600 text-sm mt-1">{{ filteredTodos.length }} tasks</p>
      </div>
      <AddTodoModal @add-todo="addTodo" />
    </div>

    <!-- Search and Filter -->
    <div class="bg-white rounded-lg shadow-sm p-4 space-y-4">
      <input
        v-model="searchItem"
        type="text"
        placeholder="Search todos..."
        class="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
      />
      <select
        v-model="status"
        class="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
      >
        <option value="all">All</option>
        <option value="completed">Completed</option>
        <option value="incomplete">Incomplete</option>
      </select>
    </div>

    <!-- Loading State -->
    <div v-if="isLoading" class="bg-blue-50 border border-blue-200 rounded-lg p-4 text-blue-800">
      Loading Todos...
    </div>

    <!-- Error State -->
    <div v-if="isError" class="bg-red-50 border border-red-200 rounded-lg p-4 text-red-800">
      Error: Failed to fetch todo list.
    </div>

    <!-- Todo Items -->
    <div v-if="!isLoading && !isError" class="space-y-3">
      <div v-if="filteredTodos.length === 0" class="text-center py-8 text-slate-500">
        No todos found
      </div>
      <TodoItem
        v-for="todo in filteredTodos"
        :key="todo.id"
        :todo="todo"
        @edit-todo="editTodo"
        @delete-todo="deleteTodo"
      />
    </div>

    <!-- Pagination -->
    <Pagination
      v-if="!isLoading && !isError && todos.length > 0"
      :current-page="currentPage"
      :total-pages="totalPages"
      @page-change="currentPage = $event"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { fetchTodos } from '../utils/api'
import { readLocalTodos, saveLocalTodos } from '../utils/localTodo'
import TodoItem from '../components/TodoItem.vue'
import AddTodoModal from '../components/AddTodoModal.vue'
import Pagination from '../components/Pagination.vue'

const ITEMS_PER_PAGE = 10
const TOTAL_API_ITEMS = 200

const searchItem = ref('')
const status = ref('all')
const currentPage = ref(1)
const localTodos = ref(readLocalTodos())
const todos = ref([])
const isLoading = ref(false)
const isError = ref(false)

const totalPages = computed(() => Math.ceil(TOTAL_API_ITEMS / ITEMS_PER_PAGE))

const combinedTodos = computed(() => [...localTodos.value, ...todos.value])

const filteredTodos = computed(() => {
  return combinedTodos.value
    .filter(t => t.title.toLowerCase().includes(searchItem.value.toLowerCase()))
    .filter(todo => {
      if (status.value === 'all') return true
      if (status.value === 'completed') return todo.completed
      if (status.value === 'incomplete') return !todo.completed
    })
})

const fetchTodosList = async () => {
  isLoading.value = true
  isError.value = false
  try {
    const data = await fetchTodos(currentPage.value, ITEMS_PER_PAGE)
    todos.value = data
  } catch (error) {
    isError.value = true
    console.error('Failed to fetch todos:', error)
  } finally {
    isLoading.value = false
  }
}

const addTodo = (todo) => {
  const updated = [todo, ...localTodos.value]
  localTodos.value = updated
  saveLocalTodos(updated)
}

const editTodo = (updatedTodo) => {
  const updated = localTodos.value.map(todo =>
    todo.id === updatedTodo.id ? updatedTodo : todo
  )
  localTodos.value = updated
  saveLocalTodos(updated)
}

const deleteTodo = (id) => {
  const updated = localTodos.value.filter(todo => todo.id !== id)
  localTodos.value = updated
  saveLocalTodos(updated)
}

onMounted(() => {
  fetchTodosList()
})
</script>
