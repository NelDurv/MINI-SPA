import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/Home.vue'
import CatalogView from '../views/Catalog.vue'
import ProductView from '../views/Product.vue'
import AboutView from '../views/About.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/catalog',
    name: 'catalog',
    component: CatalogView
  },
  {
    path: '/product/:id',
    name: 'product',
    component: ProductView,
    props: true        // ← el id se pasa como prop al componente
  },
  {
    path: '/inicio',
    redirect: '/'      // ← redirección simple
  },
  {
    path: '/about',
    alias: '/acerca',  // ← alias opcional
    name: 'about',
    component: AboutView
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router