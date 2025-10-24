import { createRouter, createWebHistory } from "vue-router"
import MainLayout from "../layouts/MainLayout.vue"
import TodoList from "../pages/TodoList.vue"
import TodoDetails from "../pages/TodoDetails.vue"
import NotFound from "../pages/NotFound.vue"

const routes = [
  {
    path: "/",
    component: MainLayout,
    children: [
      {
        path: "",
        component: TodoList,
      },
      {
        path: "/todo/:id",
        component: TodoDetails,
      },
      {
        path: "/:pathMatch(.*)*",
        component: NotFound,
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
