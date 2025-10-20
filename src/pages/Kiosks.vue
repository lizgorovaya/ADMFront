<template>
  <div class="app-container">
    <h1 class="mb-4">Управление киосками</h1>

    <!-- Поиск и кнопка добавления -->
    <div class="row mb-4 align-items-center">
      <div class="col-md-4">
        <input
          v-model="search"
          type="text"
          class="form-control"
          placeholder="Поиск киосков"
        />
      </div>
      <div class="col-md-2 ms-auto">
        <button
          @click="addKiosk"
          class="btn btn-primary w-100"
        >
          Добавить киоск
        </button>
      </div>
    </div>

    <!-- Таблица -->
    <div class="table-responsive">
      <table class="table table-dark table-striped table-bordered">
        <thead class="table-dark">
        <tr>
          <th>ID</th>
          <th>Название</th>
          <th>Локация</th>
          <th>Тип</th>
          <th>Ответственный</th>
          <th>Статус</th>
          <th>Дата обновления</th>
          <th>Действия</th>
        </tr>
        </thead>
        <tbody>
        <tr v-for="kiosk in filteredKiosks" :key="kiosk.id">
          <td>{{ kiosk.id }}</td>
          <td>{{ kiosk.name }}</td>
          <td>{{ kiosk.location }}</td>
          <td>{{ kiosk.type }}</td>
          <td>{{ kiosk.manager }}</td>
          <td>{{ kiosk.status }}</td>
          <td>{{ kiosk.updatedAt }}</td>
          <td>
            <button @click="editKiosk(kiosk)" class="btn btn-warning btn-sm me-2">Редактировать</button>
            <button @click="deleteKiosk(kiosk.id)" class="btn btn-danger btn-sm">Удалить</button>
          </td>
        </tr>
        </tbody>
      </table>
    </div>

    <div v-if="showModal" class="modal d-block" tabindex="-1">
      <div class="modal-dialog">
        <div class="modal-content dark">
          <div class="modal-header">
            <h5 class="modal-title">{{ editingKiosk ? 'Редактировать' : 'Добавить' }} киоск</h5>
            <button type="button" class="btn-close" @click="closeModal"></button>
          </div>
          <div class="modal-body">
            <form @submit.prevent="saveKiosk">
              <div class="mb-3">
                <label class="form-label">Название</label>
                <input v-model="modalName" type="text" class="form-control" required />
              </div>
              <div class="mb-3">
                <label class="form-label">Локация</label>
                <input v-model="modalLocation" type="text" class="form-control" required />
              </div>
              <div class="mb-3">
                <label class="form-label">Тип</label>
                <input v-model="modalType" type="text" class="form-control" required />
              </div>
              <div class="mb-3">
                <label class="form-label">Ответственный</label>
                <input v-model="modalManager" type="text" class="form-control" required />
              </div>
              <div class="mb-3">
                <label class="form-label">Статус</label>
                <select v-model="modalStatus" class="form-select">
                  <option value="активен">Активен</option>
                  <option value="неактивен">Неактивен</option>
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
      <!-- Backdrop -->
    </div>


  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const kiosks = ref([])
const search = ref('')

const filteredKiosks = computed(() => {
  if (!search.value) return kiosks.value
  return kiosks.value.filter(k => k.name.toLowerCase().includes(search.value.toLowerCase()))
})

const showModal = ref(false)
const editingKiosk = ref(null)
const modalName = ref('')
const modalStatus = ref('активен')
const modalLocation = ref('')
const modalType = ref('')
const modalManager = ref('')


const addKiosk = () => {
  editingKiosk.value = null
  modalName.value = ''
  modalStatus.value = 'активен'
  showModal.value = true
}

const editKiosk = (kiosk) => {
  editingKiosk.value = kiosk
  modalName.value = kiosk.name
  modalLocation.value = kiosk.location
  modalType.value = kiosk.type
  modalManager.value = kiosk.manager
  modalStatus.value = kiosk.status
  showModal.value = true
}

const saveKiosk = () => {
  if (editingKiosk.value) {
    editingKiosk.value.name = modalName.value
    editingKiosk.value.location = modalLocation.value
    editingKiosk.value.type = modalType.value
    editingKiosk.value.manager = modalManager.value
    editingKiosk.value.status = modalStatus.value
    editingKiosk.value.updatedAt = new Date().toISOString().slice(0,10) // обновляем дату
  } else {
    kiosks.value.push({
      id: kiosks.value.length + 1,
      name: modalName.value,
      location: modalLocation.value,
      type: modalType.value,
      manager: modalManager.value,
      status: modalStatus.value,
      updatedAt: new Date().toISOString().slice(0,10)
    })
  }

}

const closeModal = () => (showModal.value = false)

const deleteKiosk = (id) => {
  if (confirm('Удалить киоск?')) {
    kiosks.value = kiosks.value.filter(k => k.id !== id)
  }
}

onMounted(() => {
  kiosks.value = [
    { id: 1, name: 'Киоск 1', location: 'ул. Ленина, 10', type: 'Продажный', manager: 'Иванов', status: 'активен', updatedAt: '2025-10-20' },
    { id: 2, name: 'Киоск 2', location: 'ул. Пушкина, 5', type: 'Информационный', manager: 'Петрова', status: 'неактивен', updatedAt: '2025-10-19' },
    { id: 3, name: 'Киоск 3', location: 'пр. Мира, 7', type: 'Продажный', manager: 'Сидоров', status: 'активен', updatedAt: '2025-10-18' }
  ]

})
</script>

<style>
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

</style>
