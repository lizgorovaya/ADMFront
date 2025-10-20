import { defineStore } from 'pinia'
import axios from 'axios'

export const useKiosksStore = defineStore('kiosks', {
  state: () => ({
    kiosks: [
      { id: 1, name: 'Киоск 1', status: 'online', region: 'Север', cpu: 40, ram: 60 },
      { id: 2, name: 'Киоск 2', status: 'offline', region: 'Юг', cpu: 0, ram: 0 },
      { id: 3, name: 'Киоск 3', status: 'online', region: 'Центр', cpu: 70, ram: 80 },
    ],
  }),
  actions: {
    async fetchKiosks() {
      this.loading = true
      try {
        const res = await axios.get('http://localhost:8000/api/kiosks')
        this.kiosks = res.data
      } catch (err) {
        this.error = err
      } finally {
        this.loading = false
      }
    },
    async addKiosk(kiosk) {
      try {
        const res = await axios.post('http://localhost:8000/api/kiosks', kiosk)
        this.kiosks.push(res.data)
      } catch (err) {
        this.error = err
      }
    },
    async updateKiosk(kiosk) {
      try {
        await axios.put(`http://localhost:8000/api/kiosks/${kiosk.id}`, kiosk)
        const index = this.kiosks.findIndex(k => k.id === kiosk.id)
        if (index !== -1) this.kiosks[index] = kiosk
      } catch (err) {
        this.error = err
      }
    },
    async deleteKiosk(id) {
      try {
        await axios.delete(`http://localhost:8000/api/kiosks/${id}`)
        this.kiosks = this.kiosks.filter(k => k.id !== id)
      } catch (err) {
        this.error = err
      }
    }
  }
})
