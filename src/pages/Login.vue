<template>
  <div class="flex justify-center items-center h-screen bg-gray-100">
    <form @submit.prevent="login" class="bg-white p-6 rounded shadow w-96 space-y-4">
      <h2 class="text-xl font-bold">Вход</h2>
      <input v-model="username" type="text" placeholder="Username" class="w-full border p-2 rounded"/>
      <input v-model="password" type="password" placeholder="Password" class="w-full border p-2 rounded"/>
      <button type="submit" class="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600">Войти</button>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const username = ref('')
const password = ref('')
const router = useRouter()

function login() {
  if(username.value === 'admin' && password.value === '1234') {
    localStorage.setItem('token', 'mock-jwt-token')
    router.push('/dashboard')
  } else {
    alert('Неверный логин или пароль')
  }
}
</script>
