<script setup lang="ts">
import { ref } from 'vue'
import { useSkillsStore } from '../stores/skills'

const name = ref('')
const level = ref(1)

const skillsStore = useSkillsStore()

const addSkill = async () => {
  if (!name.value.trim()) {
    alert('El nombre es obligatorio')
    return
  }
  if (level.value < 1 || level.value > 5) {
    alert('El nivel debe estar entre 1 y 5')
    return
  }

  await skillsStore.add({ name: name.value, level: level.value })
  name.value = ''
  level.value = 1
}
</script>

<template>
  <form @submit.prevent="addSkill" class="space-y-4 bg-white p-4 rounded-lg shadow">
    <div>
      <label class="block text-sm font-medium">Nombre de la Skill</label>
      <input v-model="name" type="text" class="w-full border rounded px-2 py-1" />
    </div>
    <div>
      <label class="block text-sm font-medium">Nivel (1-5)</label>
      <input v-model.number="level" type="number" min="1" max="5" class="w-full border rounded px-2 py-1" />
    </div>
    <button
      type="submit"
      class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
    >
      Añadir
    </button>
  </form>
</template>
