<template>
  <div class="container-fluid">
    <h1 class="mb-4">Управление пользователями</h1>

    <!-- Поиск и кнопка добавления -->
    <div class="row mb-4 align-items-center">
      <div class="col-md-4">
        <input
          v-model="search"
          type="text"
          class="form-control"
          placeholder="Поиск пользователей"
        />
      </div>
      <div class="col-md-2 ms-auto">
        <button
          @click="addUser"
          class="btn btn-primary w-100"
        >
          Добавить пользователя
        </button>
      </div>
    </div>

    <!-- Таблица пользователей -->
    <div class="table-responsive">
      <table class="table table-dark table-striped table-bordered">
        <thead class="table-dark">
        <tr>
          <th>ID</th>
          <th>Имя</th>
          <th>Роль</th>
          <th>Действия</th>
        </tr>
        </thead>
        <tbody>
        <tr v-for="user in filteredUsers" :key="user.id">
          <td>{{ user.id }}</td>
          <td>{{ user.name }}</td>
          <td>{{ user.role }}</td>
          <td>
            <button @click="editUser(user)" class="btn btn-warning btn-sm me-2">
              Редактировать
            </button>
            <button @click="deleteUser(user.id)" class="btn btn-danger btn-sm">
              Удалить
            </button>
          </td>
        </tr>
        </tbody>
      </table>
    </div>

    <!-- Модальное окно -->
    <div class="modal fade" tabindex="-1" :class="{ show: showModal }" style="display: block;" v-if="showModal">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">{{ editingUser ? 'Редактировать' : 'Добавить' }} пользователя</h5>
            <button type="button" class="btn-close" @click="closeModal"></button>
          </div>
          <div class="modal-body">
            <form @submit.prevent="saveUser">
              <div class="mb-3">
                <label class="form-label">Имя</label>
                <input v-model="modalName" type="text" class="form-control" required />
              </div>
              <div class="mb-3">
                <label class="form-label">Роль</label>
                <select v-model="modalRole" class="form-select">
                  <option value="admin">Администратор</option>
                  <option value="manager">Менеджер киосков</option>
                </select>
              </div>
              <div class="d-flex justify-content-end">
                <button type="button" class="btn btn-secondary me-2" @click="closeModal">Отмена</button>
                <button type="submit" class="btn btn-primary">Сохранить</button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <div class="modal-backdrop fade show"></div>
    </div>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

// Данные пользователей
const users = ref([
  { id: 1, name: 'Иван Иванов', role: 'admin' },
  { id: 2, name: 'Мария Петрова', role: 'manager' },
  { id: 3, name: 'Алексей Сидоров', role: 'manager' },
])

const search = ref('')
const showModal = ref(false)
const editingUser = ref(null)
const modalName = ref('')
const modalRole = ref('manager')

// Фильтр по имени
const filteredUsers = computed(() => {
  if (!search.value) return users.value
  return users.value.filter(u => u.name.toLowerCase().includes(search.value.toLowerCase()))
})

// Методы
const addUser = () => {
  editingUser.value = null
  modalName.value = ''
  modalRole.value = 'manager'
  showModal.value = true
}

const editUser = (user) => {
  editingUser.value = user
  modalName.value = user.name
  modalRole.value = user.role
  showModal.value = true
}

const saveUser = () => {
  if (editingUser.value) {
    editingUser.value.name = modalName.value
    editingUser.value.role = modalRole.value
  } else {
    const newId = Math.max(...users.value.map(u => u.id)) + 1
    users.value.push({ id: newId, name: modalName.value, role: modalRole.value })
  }
  showModal.value = false
}

const deleteUser = (id) => {
  if (confirm('Удалить пользователя?')) {
    users.value = users.value.filter(u => u.id !== id)
  }
}

const closeModal = () => (showModal.value = false)
</script>

<style>
/* Убираем дефолтный скролл модального окна для Bootstrap при ручном управлении */

/* Контейнер растягиваем на всю ширину и убираем сдвиги */
.container-fluid {
  width: 1500px;
}


/* Таблица занимает всю ширину */
.table-responsive {
  width: 100%;
}

/* Модальное окно вручную показано через Vue */
.modal {
  //display: block;
  background: transparent;
}

.form-label{
  color:black;
}
.modal-title{
  color: #181818;
}

h1.mb-4{
  margin-top: -200px;

}

</style>
