<template>
  <!-- Внешний контейнер с фиксированной шириной -->
  <div class="min-h-screen bg-gray-100 text-gray-900 flex justify-center p-4">

    <!-- Контент с шириной 1400px -->
    <div style="width: 1400px;">

      <!-- Заголовок -->
      <h2 class="mb-4 text-2xl font-bold">Dashboard</h2>

      <!-- Графики -->
      <div class="flex flex-wrap gap-4 mb-4">
        <!-- Просмотры -->
        <div class="flex-1 min-w-[600px]">
          <div class="card shadow-sm h-full w-full">
            <div class="card-header bg-primary text-white">
              Просмотры
            </div>
            <div class="card-body p-3 w-full">
              <BarChart
                :data="content"
                labelKey="title"
                valueKey="views"
                color="#2563eb"
                class="w-full"
              />
            </div>
          </div>
        </div>

        <!-- Посещения -->
        <div class="flex-1 min-w-[600px]">
          <div class="card shadow-sm h-full w-full">
            <div class="card-header bg-warning text-dark">
              Посещения
            </div>
            <div class="card-body p-3 w-full">
              <BarChart
                :data="content"
                labelKey="title"
                valueKey="visits"
                color="#eab308"
                class="w-full"
              />
            </div>
          </div>
        </div>
      </div>

      <!-- Карта -->
      <div class="mb-4 w-full">
        <div class="card shadow-sm w-full">
          <div class="card-header bg-info text-white">
            Расположение киосков
          </div>
          <div class="card-body p-0 w-full">
            <div id="map" class="w-full" style="height:400px;"></div>
          </div>
        </div>
      </div>

      <!-- Таблица -->
      <div class="w-full">
        <KioskTable :content="content" />
      </div>

    </div>
  </div>
</template>

<script setup>
import BarChart from '../components/BarChart.vue'
import KioskTable from '../components/KioskTable.vue'
import { onMounted } from 'vue'
import L from 'leaflet'

const content = [
  { id: 1, title: 'Блок приветствия', updatedAt: '2025-10-20 09:30', views: 120, visits: 80 },
  { id: 2, title: 'Новости', updatedAt: '2025-10-20 09:40', views: 90, visits: 70 },
  { id: 3, title: 'Информация о продуктах', updatedAt: '2025-10-19 18:45', views: 50, visits: 40 },
  { id: 4, title: 'Акции', updatedAt: '2025-10-19 18:50', views: 75, visits: 60 },
  { id: 5, title: 'Объявления', updatedAt: '2025-10-20 08:10', views: 200, visits: 150 },
  { id: 6, title: 'Новости компании', updatedAt: '2025-10-20 08:20', views: 180, visits: 140 }
]

// Координаты киосков в Бресте
const kiosks = [
  { id: 1, title: 'Киоск 1', lat: 52.097621, lng: 23.687780 },
  { id: 2, title: 'Киоск 2', lat: 52.096500, lng: 23.684300 },
  { id: 3, title: 'Киоск 3', lat: 52.099000, lng: 23.690000 }
]

onMounted(() => {
  // Создаем карту, центр Бреста
  const map = L.map('map', { scrollWheelZoom: false }).setView([52.097621, 23.687780], 13)

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
  }).addTo(map)

  // Добавляем все киоски как маркеры на одной карте
  kiosks.forEach(k => {
    L.marker([k.lat, k.lng]).addTo(map).bindPopup(`<b>${k.title}</b>`)
  })
})
</script>

<style>
body {
  overflow-x: hidden; /* предотвращает боковой скролл */
}

#map {
  width: 100%;
  height: 100%;
  min-height: 400px; /* карта не будет слишком маленькой */
}
</style>
