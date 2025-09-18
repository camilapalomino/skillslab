<script setup lang="ts">
import { onMounted } from 'vue'
import { useSkillsStore } from '../stores/skills'
import SkillForm from '../components/SkillForm.vue'
import SkillList from '../components/SkillList.vue'

const skillsStore = useSkillsStore()

onMounted(() => {
  skillsStore.fetchAll()
})
</script>

<template>
  <div class="space-y-6">
    <h2 class="text-2xl font-bold">Gestión de Skills</h2>

    <!-- Formulario para añadir -->
    <SkillForm />

    <!-- Lista de skills -->
    <SkillList :skills="skillsStore.skills" />
  </div>
</template>
