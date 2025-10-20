<template>
  <div class="app-container">
    <!-- Заголовок страницы -->
    <h1 class="mb-4">Управление контентом</h1>

    <!-- Поиск и кнопка добавления -->
    <div class="row mb-4 align-items-center">
      <div class="col-md-4">
        <input
          v-model="search"
          type="text"
          class="form-control"
          placeholder="Поиск по заголовкам"
        />
      </div>
      <div class="col-md-2 ms-auto">
        <button @click="addContent" class="btn btn-primary w-100">
          Добавить блок
        </button>
      </div>
    </div>

    <!-- Список блоков -->
    <div class="row g-3">
      <div v-for="item in filteredContent" :key="item.id" class="col-12">
        <div class="card shadow-sm">
          <div class="card-body">
            <h5 class="card-title">{{ item.title }}</h5>
            <p class="card-text">{{ item.text }}</p>
            <div class="d-flex justify-content-end">
              <button @click="editContent(item)" class="btn btn-warning btn-sm me-2">
                Редактировать
              </button>
              <button @click="deleteContent(item.id)" class="btn btn-danger btn-sm">
                Удалить
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Модальное окно -->
    <div v-if="showModal" class="modal-overlay">
      <div class="modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">{{ editingItem ? 'Редактировать' : 'Добавить' }} блок</h5>
            <button type="button" class="btn-close" @click="closeModal"></button>
          </div>
          <div class="modal-body">
            <form @submit.prevent="saveContent">
              <div class="mb-3">
                <label class="form-label">Заголовок</label>
                <input v-model="modalTitle" type="text" class="form-control" required />
              </div>
              <div class="mb-3">
                <label class="form-label">Текст</label>
                <textarea v-model="modalText" class="form-control" rows="3"></textarea>
              </div>
              <div class="d-flex justify-content-end">
                <button type="button" class="btn btn-secondary me-2" @click="closeModal">Отмена</button>
                <button type="submit" class="btn btn-primary">Сохранить</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const content = ref([
  { id: 1, title: 'Блок 1', text: 'Текст первого блока' },
  { id: 2, title: 'Блок 2', text: 'Текст второго блока' },
  { id: 3, title: 'Блок 3', text: 'Текст третьего блока' },
])

const search = ref('')
const showModal = ref(false)
const editingItem = ref(null)
const modalTitle = ref('')
const modalText = ref('')

const filteredContent = computed(() => {
  if (!search.value) return content.value
  return content.value.filter(c => c.title.toLowerCase().includes(search.value.toLowerCase()))
})

const addContent = () => {
  editingItem.value = null
  modalTitle.value = ''
  modalText.value = ''
  showModal.value = true
}

const editContent = (item) => {
  editingItem.value = item
  modalTitle.value = item.title
  modalText.value = item.text
  showModal.value = true
}

const saveContent = () => {
  if (editingItem.value) {
    editingItem.value.title = modalTitle.value
    editingItem.value.text = modalText.value
  } else {
    const newId = Math.max(...content.value.map(c => c.id)) + 1
    content.value.push({ id: newId, title: modalTitle.value, text: modalText.value })
  }
  showModal.value = false
}

const deleteContent = (id) => {
  if (confirm('Удалить блок?')) {
    content.value = content.value.filter(c => c.id !== id)
  }
}

const closeModal = () => (showModal.value = false)
</script>

<style>
/* Глобальный контейнер для страницы */

.app-container {
  width: 1500px;
  padding: 20px;
}

/* Модальное окно поверх всего */
/* Модальное окно поверх всего */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5); /* затемнение фона */
  color: black;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1050;
}

/* Карточка внутри модалки */
.modal-dialog-centered {
  background-color: white;
  border: 2px solid #ccc; /* чёткое очертание */
  border-radius: 10px; /* лёгкое скругление */
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.25); /* лёгкая тень */
  padding: 20px;
  width: 500px;
  max-width: 90%;
}




.card {
  background-color: #343a40; /* светло-серый фон */
  border: none;
  border-radius: 8px;
}

.card-title {
  color: #ffffff;
  font-weight: 600;
}

.card-text {
  color: #ffffff;
}

.card:hover {
  background-color: #e4e4e4; /* чуть темнее при наведении */
  transition: background-color 0.2s ease;


}

.app-container{
  margin-top: 200px !important;
}


</style>
