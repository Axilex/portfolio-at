<template>
  <GlassCard>
    <div class="diagram-card">
      <h3 class="diagram-card__title">{{ project.title }}</h3>
      <p class="diagram-card__description">{{ project.description }}</p>

      <div class="diagram-card__diagram" v-html="project.diagramSvg"></div>

      <div class="diagram-card__tags">
        <TechBadge v-for="tag in project.tags" :key="tag.name" :tech="tag" />
      </div>
    </div>
  </GlassCard>
</template>

<script setup lang="ts">
import GlassCard from '@/shared/components/ui/GlassCard.vue';
import TechBadge from '@/shared/components/ui/TechBadge.vue';
import type { ArchitectureProject } from '@/features/projects/types/project.types';

interface Props {
  project: ArchitectureProject;
}

defineProps<Props>();
</script>

<style scoped>
.diagram-card__title {
  font-size: var(--text-2xl);
  font-weight: 600;
  color: var(--color-text-primary);
  margin-bottom: 12px;
}

.diagram-card__description {
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-md);
  line-height: 1.6;
}

.diagram-card__diagram {
  margin-bottom: var(--spacing-md);
  padding: var(--spacing-md);
  background: rgba(15, 23, 42, 0.5);
  border-radius: var(--radius-md);
  overflow: hidden;
}

.diagram-card__diagram :deep(svg) {
  width: 100%;
  height: auto;
  display: block;
}

.diagram-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
</style>
