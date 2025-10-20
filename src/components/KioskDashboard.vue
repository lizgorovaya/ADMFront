<template>
  <div class="p-6 min-h-screen bg-gray-100 text-gray-900 max-w-4xl mx-auto">
    <h1 class="text-2xl font-bold mb-6">Панель управления киоском</h1>

    <!-- График просмотров -->
    <div class="bg-white shadow rounded p-4 mb-8">
      <h2 class="font-bold text-lg mb-4">Просмотры</h2>
      <div class="flex items-end gap-4 h-40 border-b pb-2">
        <div
          v-for="item in content"
          :key="'views-' + item.id"
          class="w-10 rounded-t transition-all duration-300 hover:opacity-80 shadow-sm"
          :style="{
            background: 'linear-gradient(to top, #2563eb, #60a5fa)',
            height: (item.views * scale.views) + 'px'
          }"
          :title="item.title + ': ' + item.views"
        ></div>
      </div>
      <div class="flex gap-4 text-xs mt-2 justify-between">
        <span
          v-for="item in content"
          :key="'views-label-' + item.id"
          class="w-10 text-center truncate"
        >
          {{ item.id }}
        </span>
      </div>
    </div>

    <!-- График посещений -->
    <div class="bg-white shadow rounded p-4 mb-8">
      <h2 class="font-bold text-lg mb-4">Посещения</h2>
      <div class="flex items-end gap-4 h-40 border-b pb-2">
        <div
          v-for="item in content"
          :key="'visits-' + item.id"
          class="w-10 rounded-t transition-all duration-300 hover:opacity-80 shadow-sm"
          :style="{
            background: 'linear-gradient(to top, #eab308, #fde047)',
            height: (item.visits * scale.visits) + 'px'
          }"
          :title="item.title + ': ' + item.visits"
        ></div>
      </div>
      <div class="flex gap-4 text-xs mt-2 justify-between">
        <span
          v-for="item in content"
          :key="'visits-label-' + item.id"
          class="w-10 text-center truncate"
        >
          {{ item.id }}
        </span>
      </div>
    </div>

    <!-- Таблица контента -->
    <div class="bg-white shadow rounded p-4 overflow-x-auto">
      <h2 class="font-bold text-lg mb-4">Контент киоска</h2>
      <table class="w-full border-collapse border text-gray-900 min-w-[600px]">
        <thead>
        <tr class="bg-gray-200">
          <th class="border p-2">ID</th>
          <th class="border p-2">Заголовок</th>
          <th class="border p-2">Просмотры</th>
          <th class="border p-2">Посещения</th>
          <th class="border p-2">Последнее обновление</th>
        </tr>
        </thead>
        <tbody>
        <tr
          v-for="item in content"
          :key="'row-' + item.id"
          class="border-t hover:bg-gray-50 transition"
        >
          <td class="border p-2 text-center">{{ item.id }}</td>
          <td class="border p-2">{{ item.title }}</td>
          <td class="border p-2 text-center">{{ item.views }}</td>
          <td class="border p-2 text-center">{{ item.visits }}</td>
          <td class="border p-2">{{ item.updatedAt }}</td>
        </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
const content = [
  { id: 1, title: 'Блок приветствия', updatedAt: '2025-10-20 09:30', views: 120, visits: 80 },
  { id: 2, title: 'Новости', updatedAt: '2025-10-20 09:40', views: 90, visits: 70 },
  { id: 3, title: 'Информация о продуктах', updatedAt: '2025-10-19 18:45', views: 50, visits: 40 },
  { id: 4, title: 'Акции', updatedAt: '2025-10-19 18:50', views: 75, visits: 60 },
  { id: 5, title: 'Объявления', updatedAt: '2025-10-20 08:10', views: 200, visits: 150 },
  { id: 6, title: 'Новости компании', updatedAt: '2025-10-20 08:20', views: 180, visits: 140 }
]

const chartHeight = 160
const maxView = Math.max(...content.map(i => i.views))
const maxVisit = Math.max(...content.map(i => i.visits))

const scale = {
  views: chartHeight / maxView,
  visits: chartHeight / maxVisit
}
</script>
