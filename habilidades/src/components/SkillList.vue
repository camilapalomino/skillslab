<script setup lang="ts">
import { ref } from 'vue'
import { useSkillsStore } from '../stores/skills'

const props = defineProps<{ skills: { id: number, name: string, level: number }[] }>()
const skillsStore = useSkillsStore()

const editingId = ref<number | null>(null)
const editName = ref('')
const editLevel = ref(1)

const startEdit = (skill: any) => {
  editingId.value = skill.id
  editName.value = skill.name
  editLevel.value = skill.level
}

const saveEdit = async () => {
  if (editingId.value !== null) {
    await skillsStore.update(editingId.value, { name: editName.value, level: editLevel.value })
    editingId.value = null
  }
}
</script>

<template>
  <div class="space-y-4">
    <div
      v-for="skill in props.skills"
      :key="skill.id"
      class="flex items-center justify-between bg-white p-3 rounded-lg shadow"
    >
      <div v-if="editingId === skill.id" class="flex gap-2">
        <input v-model="editName" class="border rounded px-2 py-1" />
        <input v-model.number="editLevel" type="number" min="1" max="5" class="w-16 border rounded px-2 py-1" />
        <button @click="saveEdit" class="bg-green-600 text-white px-2 rounded">💾</button>
      </div>
      <div v-else>
        <p class="font-semibold">{{ skill.name }}</p>
        <p class="text-sm text-gray-600">Nivel: {{ skill.level }}</p>
      </div>
      <div class="flex gap-2">
        <button
          v-if="editingId !== skill.id"
          @click="startEdit(skill)"
          class="bg-yellow-500 text-white px-2 rounded"
        >
          ✏️
        </button>
        <button
          @click="skillsStore.remove(skill.id)"
          class="bg-red-600 text-white px-2 rounded"
        >
          🗑️
        </button>
      </div>
    </div>
  </div>
</template>
