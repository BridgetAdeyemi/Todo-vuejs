export const fetchTodos = async (page = 1, limit = 10) => {
  const response = await fetch(`https://jsonplaceholder.typicode.com/todos?_page=${page}&_limit=${limit}`)
  if (!response.ok) {
    throw new Error("Failed to fetch todos")
  }
  const data = await response.json()
  return data
}

export const fetchTodoId = async (id) => {
  const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`)
  if (!response.ok) throw new Error("Failed to fetch todo details")
  const data = await response.json()
  return data
}
