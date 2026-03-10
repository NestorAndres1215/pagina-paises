import { createRouter, createWebHistory } from "vue-router"

import Home from "../views/Home.vue"
import PaisDetalle from "../views/PaisDetalle.vue"

const routes = [
  {
    path: "/",
    name: "home",
    component: Home
  },
  {
    path: "/pais/:nombre",
    name: "pais",
    component: PaisDetalle
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router