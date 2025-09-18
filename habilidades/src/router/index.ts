import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import SkillsView from '../views/SkillsView.vue'
import BadgesView from '../views/BadgesView.vue'

const routes = [
  { path: '/', component: HomeView },
  { path: '/skills', component: SkillsView },
  { path: '/badges', component: BadgesView },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
