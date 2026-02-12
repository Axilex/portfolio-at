<template>
  <Section variant="content" id="projects">
    <Container>
      <div class="projects">
        <h2 class="projects__title">Projets & Réalisations</h2>

        <div class="projects__grid">
          <component
            v-for="project in filteredProjects"
            :key="project.id"
            :is="getCardComponent(project.type)"
            :project="project"
          />
        </div>
      </div>
    </Container>
  </Section>
</template>

<script setup lang="ts">
import type { Component } from 'vue';
import Section from '@/shared/components/layout/Section.vue';
import Container from '@/shared/components/layout/Container.vue';
import { ApiEndpointCard, DiagramCard, CodeSnippetCard, FullProjectCard } from './components';
import { useProjects } from './composables/useProjects';
import type { ProjectType } from './types/project.types';

const { filteredProjects } = useProjects();

const componentMap: Record<ProjectType, Component> = {
  api: ApiEndpointCard,
  architecture: DiagramCard,
  code: CodeSnippetCard,
  full: FullProjectCard,
};

const getCardComponent = (type: ProjectType): Component => {
  return componentMap[type];
};
</script>

<style scoped>
.projects__title {
  font-size: var(--text-5xl);
  font-weight: 700;
  color: var(--color-text-primary);
  margin-bottom: var(--spacing-lg);
  text-align: center;
}

.projects__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: var(--spacing-md);
}

@media (max-width: 640px) {
  .projects__grid {
    grid-template-columns: 1fr;
  }

  .projects__title {
    font-size: 30px;
  }
}
</style>
