import { defineStore } from 'pinia'
import axios from 'axios'

export const useBadgesStore = defineStore('badges', {
  state: () => ({
    badges: [] as any[],
  }),
  actions: {
    async refresh() {
      const res = await axios.get('/api/badges')
      this.badges = res.data
    }
  }
})
