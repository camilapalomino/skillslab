import { defineStore } from 'pinia'
import axios from 'axios'

export const useSkillsStore = defineStore('skills', {
  state: () => ({
    skills: [] as { id: number, name: string, level: number }[],
  }),
  getters: {
    averageLevel: (state) =>
      state.skills.length
        ? state.skills.reduce((a, s) => a + s.level, 0) / state.skills.length
        : 0,
  },
  actions: {
    async fetchAll() {
      const res = await axios.get('/api/skills')
      this.skills = res.data
    },
    async add(skill: { name: string, level: number }) {
      const res = await axios.post('/api/skills', skill)
      this.skills.push(res.data)
    },
    async update(id: number, skill: { name: string, level: number }) {
      await axios.patch(`/api/skills/${id}`, skill)
      await this.fetchAll()
    },
    async remove(id: number) {
      await axios.delete(`/api/skills/${id}`)
      this.skills = this.skills.filter(s => s.id !== id)
    }
  }
})
