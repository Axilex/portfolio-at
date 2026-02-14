<template>
  <div id="app">
    <Hero />
    <About />
    <ProjectsGrid />
    <Contact />
  </div>
</template>

<script setup lang="ts">
import Hero from '@/features/hero/Hero.vue';
import { About } from '@/features/about';
import ProjectsGrid from '@/features/projects/ProjectsGrid.vue';
import { Contact } from '@/features/contact';
</script>

<style>
#app {
  min-height: 100vh;
  background: linear-gradient(135deg, var(--color-bg-secondary) 0%, var(--color-bg-primary) 100%);
}
</style>
