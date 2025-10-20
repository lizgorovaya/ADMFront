import { io } from 'socket.io-client'
import { ref } from 'vue'

export const socket = io('http://localhost:3000') // пример локального сервера

export const kiosksStatus = ref([])

socket.on('connect', () => {
  console.log('Connected to server')
})

socket.on('status/update', (data) => {
  kiosksStatus.value = data
})
