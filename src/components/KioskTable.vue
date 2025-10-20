<template>
  <div class="card shadow-sm">
<!--    <div class="card-header bg-secondary text-white">-->
<!--      Киоски-->
<!--    </div>-->
    <div class="card-body p-0">
      <div class="table-responsive">
        <table class="table table-striped table-hover mb-0">
          <thead class="table-dark">
          <tr>
            <th>ID</th>
            <th>Киоск</th>
            <th>Просмотры</th>
            <th>Посещения</th>
            <th>Последнее обновление</th>
          </tr>
          </thead>
          <tbody>
          <tr v-for="item in content1" :key="item.id">
            <td class="text-center">{{ item.id }}</td>
            <td>{{ item.title }}</td>
            <td class="text-center">{{ item.views }}</td>
            <td class="text-center">{{ item.visits }}</td>
            <td>{{ item.updatedAt }}</td>
          </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  content1: {
    type: Array,
    required: true
  }
})
</script>
