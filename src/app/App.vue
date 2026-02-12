<template>
  <div id="app">
    <Hero />
    <ProjectsGrid />
  </div>
</template>

<script setup lang="ts">
import Hero from '@/features/hero/Hero.vue';
import ProjectsGrid from '@/features/projects/ProjectsGrid.vue';
</script>

<style>
#app {
  min-height: 100vh;
  background: linear-gradient(135deg, var(--color-bg-secondary) 0%, var(--color-bg-primary) 100%);
}
</style>
