import { computed } from 'vue'
import { useSkillsStore } from '../stores/skills'

export function useBadgeProgress() {
  const skillsStore = useSkillsStore()

  // Definición de insignias
  const badges = computed(() => {
    const skills = skillsStore.skills
    const count = skills.length
    const avg = skillsStore.averageLevel
    const hasLevel = (n: number) => skills.some(s => s.level >= n)

    return [
      {
        id: 1,
        name: 'Primer skill',
        description: 'Agrega tu primera habilidad',
        progress: count >= 1 ? 1 : count / 1,
        unlocked: count >= 1,
      },
      {
        id: 2,
        name: '3 habilidades',
        description: 'Alcanza 3 skills registradas',
        progress: Math.min(count / 3, 1),
        unlocked: count >= 3,
      },
      {
        id: 3,
        name: '5 habilidades',
        description: 'Alcanza 5 skills registradas',
        progress: Math.min(count / 5, 1),
        unlocked: count >= 5,
      },
      {
        id: 4,
        name: 'Nivel inicial',
        description: 'Tener una skill de nivel 1+',
        progress: hasLevel(1) ? 1 : 0,
        unlocked: hasLevel(1),
      },
      {
        id: 5,
        name: 'Nivel medio',
        description: 'Tener una skill de nivel 3+',
        progress: hasLevel(3) ? 1 : 0,
        unlocked: hasLevel(3),
      },
      {
        id: 6,
        name: 'Nivel experto',
        description: 'Tener una skill de nivel 5+',
        progress: hasLevel(5) ? 1 : 0,
        unlocked: hasLevel(5),
      },
      {
        id: 7,
        name: 'Promedio intermedio',
        description: 'Promedio de nivel ≥ 3',
        progress: Math.min(avg / 3, 1),
        unlocked: avg >= 3,
      },
      {
        id: 8,
        name: 'Promedio experto',
        description: 'Promedio de nivel ≥ 4',
        progress: Math.min(avg / 4, 1),
        unlocked: avg >= 4,
      },
      {
        id: 9,
        name: 'Constancia',
        description: 'Actualizar al menos 1 skill',
        progress: 0, // 👉 este lo puedes conectar cuando guardes "updatedAt"
        unlocked: false,
      },
      {
        id: 10,
        name: 'Maestro absoluto',
        description: 'Registrar 10 habilidades',
        progress: Math.min(count / 10, 1),
        unlocked: count >= 10,
      },
    ]
  })

  return { badges }
}
