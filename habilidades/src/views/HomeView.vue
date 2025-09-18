<template>
  <div class="text-center space-y-4">
    <h1 class="text-3xl font-bold">Bienvenido a SkillBoard 🎓</h1>
    <p class="text-gray-600">
      Administra tus habilidades y desbloquea insignias mientras avanzas.
    </p>
    <div class="flex justify-center gap-4 mt-6">
      <RouterLink
        to="/skills"
        class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
      >
        Ir a Skills
      </RouterLink>
      <RouterLink
        to="/badges"
        class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
      >
        Ir a Badges
      </RouterLink>
    </div>
  </div>
</template>
