import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/store/auth'

import Dashboard from '@/pages/Dashboard.vue'
import Kiosks from '@/pages/Kiosks.vue'
import Content from '@/pages/Content.vue'
import Users from '@/pages/Users.vue'
import Login from '@/pages/Login.vue'
import Settings from '@/pages/Settings.vue';


const routes = [
  { path: '/login', name: 'Login', component: Login },


  { path: '/dashboard', name: 'Dashboard', component: Dashboard, meta: { requiresAuth: true } },
  { path: '/kiosks', name: 'Kiosks', component: Kiosks, meta: { requiresAuth: true } },
  { path: '/content', name: 'Content', component: Content, meta: { requiresAuth: true } },
  { path: '/settings', name: 'Settings', component: Settings },
  { path: '/users', name: 'Users', component: Users, meta: { requiresAuth: true, role: 'admin' } },

  // Редирект с корня на Dashboard
  { path: '/', redirect: '/dashboard' }
]


export const router = createRouter({
  history: createWebHistory(),
  routes
})

// Навигационный guard
// router.beforeEach((to) => {
//   const auth = useAuthStore()
//
//   if (to.meta.requiresAuth && !auth.isAuthenticated) {
//     return { name: 'Login' }
//   }
//
//   if (to.meta.role && auth.userRole !== to.meta.role) {
//     return { name: 'Dashboard' }
//   }
// })
