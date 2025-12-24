import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/components/Home.vue'
import Login from '@/components/Login.vue'
import Search from '@/components/Search.vue'
import Category from '@/components/Category.vue'
import Register from '@/components/Register.vue'
import ProductDetails from '@/components/ProductDetails.vue'
import Panier from '@/components/Panier.vue'
import NotFound from '@/components/NotFound.vue'

const routes = [
  {
    path: '/',
    redirect: '/acceuil',
  },
  {
    path: '/acceuil',
    name: 'Home',
    component: Home,
  },
  {
    path: '/panier',
    component: Panier,
    props: true,
  },
  {
    path: '/form',
    component: Home,
  },
  {
    path: '/login',
    name: 'login',
    component: Login,
  },
  {
    path: '/categorie/:nom',
    name: 'category',
    component: Category,
  },
  {
    path: '/search',
    name: 'search',
    component: Search,
  },
  {
    path: '/register',
    component: Register,
  },
  {
    path: '/product/:id',

    component: ProductDetails,
  },
  {
    path: '/:pathMatch(.*)*',
    component: NotFound,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
