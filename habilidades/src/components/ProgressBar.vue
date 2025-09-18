<script setup lang="ts">
const props = defineProps<{ value: number; max?: number }>()
</script>

<template>
  <div class="w-full bg-gray-300 rounded h-4 overflow-hidden">
    <div
      class="bg-blue-600 h-4"
      :style="{ width: ((props.value / (props.max || 100)) * 100) + '%' }"
    ></div>
  </div>
</template>
