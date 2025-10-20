<!--<template>-->
<!--  <div class="flex h-screen bg-gray-100">-->
<!--    &lt;!&ndash; Боковое меню &ndash;&gt;-->
<!--    <aside class="w-64 bg-indigo-700 text-white flex flex-col">-->
<!--      <div class="p-4 text-2xl font-bold border-b border-indigo-500">-->
<!--        Kiosk Admin-->
<!--      </div>-->
<!--      <nav class="flex-1 p-4 space-y-2">-->
<!--        <router-link-->
<!--          to="/dashboard"-->
<!--          class="block px-3 py-2 rounded hover:bg-indigo-600"-->
<!--          active-class="bg-indigo-600"-->
<!--        >-->
<!--          Панель-->
<!--        </router-link>-->
<!--        <router-link-->
<!--          to="/kiosks"-->
<!--          class="block px-3 py-2 rounded hover:bg-indigo-600"-->
<!--          active-class="bg-indigo-600"-->
<!--        >-->
<!--          Киоски-->
<!--        </router-link>-->
<!--        <router-link-->
<!--          to="/content"-->
<!--          class="block px-3 py-2 rounded hover:bg-indigo-600"-->
<!--          active-class="bg-indigo-600"-->
<!--        >-->
<!--          Контент-->
<!--        </router-link>-->
<!--        <router-link-->
<!--          to="/users"-->
<!--          class="block px-3 py-2 rounded hover:bg-indigo-600"-->
<!--          active-class="bg-indigo-600"-->
<!--        >-->
<!--          Пользователи-->
<!--        </router-link>-->
<!--      </nav>-->
<!--      <div class="p-4 border-t border-indigo-500">-->
<!--        <button-->
<!--          @click="logout"-->
<!--          class="w-full bg-red-600 py-2 rounded hover:bg-red-700 transition"-->
<!--        >-->
<!--          Выйти-->
<!--        </button>-->
<!--      </div>-->
<!--    </aside>-->

<!--    &lt;!&ndash; Основное содержимое &ndash;&gt;-->
<!--    <main class="flex-1 overflow-y-auto p-6">-->
<!--      <router-view />-->
<!--    </main>-->
<!--  </div>-->
<!--</template>-->

<!--<script setup>-->
<!--import { useAuthStore } from '@/store/auth.js'-->
<!--import { useRouter } from 'vue-router'-->

<!--const auth = useAuthStore()-->
<!--const router = useRouter()-->

<!--const logout = () => {-->
<!--  auth.logout()-->
<!--  router.push('/login')-->
<!--}-->
<!--</script>-->
