import axios from 'axios'
import MockAdapter from 'axios-mock-adapter'

// Crear instancia del mock
const mock = new MockAdapter(axios, { delayResponse: 500 })

// --- Datos iniciales ---
let skills = [
  { id: 1, name: 'JavaScript', level: 3 },
  { id: 2, name: 'Vue.js', level: 4 }
]

let badges = [
  { id: 1, name: 'Primer skill', unlocked: false },
  { id: 2, name: 'Experto Vue', unlocked: false },
]

// --- Endpoints de Skills ---
mock.onGet('/api/skills').reply(200, skills)

mock.onPost('/api/skills').reply(config => {
  const newSkill = JSON.parse(config.data)
  newSkill.id = skills.length ? skills[skills.length - 1].id + 1 : 1
  skills.push(newSkill)
  return [201, newSkill]
})

mock.onPatch(/\/api\/skills\/\d+/).reply(config => {
  const id = parseInt(config.url!.split('/').pop()!)
  const updated = JSON.parse(config.data)
  skills = skills.map(s => (s.id === id ? { ...s, ...updated } : s))
  return [200, { success: true }]
})

mock.onDelete(/\/api\/skills\/\d+/).reply(config => {
  const id = parseInt(config.url!.split('/').pop()!)
  skills = skills.filter(s => s.id !== id)
  return [200, { success: true }]
})

// --- Endpoints de Badges ---
mock.onGet('/api/badges').reply(200, badges)

// Exportar mock para importarlo en main.ts
export default mock
