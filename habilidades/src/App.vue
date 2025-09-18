<template>
  <div class="min-h-screen bg-gray-100">
    <nav class="bg-blue-600 text-white p-4 flex gap-4">
      <RouterLink to="/">Home</RouterLink>
      <RouterLink to="/skills">Skills</RouterLink>
      <RouterLink to="/badges">Badges</RouterLink>
    </nav>
    <main class="p-6">
      <RouterView />
    </main>
  </div>
</template>
