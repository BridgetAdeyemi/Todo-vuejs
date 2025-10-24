const KEY = "localTodos"

export const readLocalTodos = () => JSON.parse(localStorage.getItem(KEY) || "[]")

export const saveLocalTodos = (list) => localStorage.setItem(KEY, JSON.stringify(list))
