<template>
  <div>
    <!-- Navbar -->
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
      <div class="container-fluid">
        <a class="navbar-brand" href="#" @click.prevent="toggleSidebar">
          ☰ Kiosk Admin
        </a>
      </div>
    </nav>

    <!-- Sidebar -->
    <div :class="['sidebar', { open: isSidebarOpen }]">
      <!-- Кнопка закрытия -->
      <div class="close-btn" @click="toggleSidebar">
        <span>←</span>
      </div>

      <ul class="list-unstyled p-3">
        <li><router-link to="/dashboard">Dashboard</router-link></li>
        <li><router-link to="/kiosks">Kiosks</router-link></li>
        <li><router-link to="/content">Content</router-link></li>
        <li><router-link to="/users">Users</router-link></li>
        <li><router-link to="/settings">Settings</router-link></li>
      </ul>
    </div>

    <!-- Основной контент -->
    <main class="content">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const isSidebarOpen = ref(false)

const toggleSidebar = () => {
  isSidebarOpen.value = !isSidebarOpen.value
}
</script>

<style>
body {
  margin: 0;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background-color: #f8f9fa;
}

/* Sidebar */
.sidebar {
  position: fixed;
  top: 0;
  left: -250px;
  width: 250px;
  height: 100vh;
  background-color: #343a40;
  color: white;
  transition: left 0.3s;
  z-index: 1050;
  display: flex;
  flex-direction: column;
}
.sidebar.open {
  left: 0;
}

/* Кнопка закрытия */
.close-btn {
  text-align: right;
  padding: 10px 15px;
  cursor: pointer;
  font-size: 20px;
  color: #ccc;
  transition: color 0.2s;
}
.close-btn:hover {
  color: white;
}

.sidebar ul {
  margin-top: 20px;
}
.sidebar ul li {
  padding: 10px 15px;
}
.sidebar ul li a {
  color: white;
  text-decoration: none;
}
.sidebar ul li a:hover {
  text-decoration: underline;
}

/* Контент */
.content {
  transition: margin-left 0.3s;
  margin-left: 0;
  padding: 20px;
}
.sidebar.open ~ .content {
  margin-left: 0;
}

/* Navbar */
.navbar {
  width: 100%;
  position: relative;
  left: 0;
  margin: 0;
}
</style>
