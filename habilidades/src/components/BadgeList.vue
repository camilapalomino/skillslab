<script setup lang="ts">
const props = defineProps<{ badges: any[] }>()
</script>

<template>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
    <div
      v-for="badge in props.badges"
      :key="badge.id"
      class="p-4 border rounded-lg shadow"
      :class="badge.unlocked ? 'bg-green-100' : 'bg-gray-100'"
    >
      <h3 class="font-semibold">{{ badge.name }}</h3>
      <p class="text-sm text-gray-600">{{ badge.description }}</p>
      <div class="mt-2">
        <progress class="w-full" :value="badge.progress * 100" max="100"></progress>
      </div>
      <p class="text-xs mt-1">{{ (badge.progress * 100).toFixed(0) }}%</p>
    </div>
  </div>
</template>
