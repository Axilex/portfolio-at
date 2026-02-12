import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  history: createWebHistory('/'), // Utilise directement la base définie dans vite.config.ts
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/App.vue'),
    },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    }
    return { top: 0 };
  },
});

export default router;
