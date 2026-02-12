<template>
  <GlassCard>
    <div class="full-card">
      <div v-if="project.image" class="full-card__image">
        <img :src="project.image" :alt="project.title" />
      </div>

      <div class="full-card__content">
        <h3 class="full-card__title">{{ project.title }}</h3>
        <p class="full-card__description">{{ project.description }}</p>

        <div class="full-card__links">
          <a
            v-if="project.githubUrl"
            :href="project.githubUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="full-card__link full-card__link--github"
          >
            <span class="full-card__link-icon">🔗</span>
            GitHub
          </a>
          <a
            v-if="project.liveUrl"
            :href="project.liveUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="full-card__link full-card__link--live"
          >
            <span class="full-card__link-icon">🚀</span>
            Démo Live
          </a>
        </div>

        <div class="full-card__tags">
          <TechBadge v-for="tag in project.tags" :key="tag.name" :tech="tag" />
        </div>
      </div>
    </div>
  </GlassCard>
</template>

<script setup lang="ts">
import GlassCard from '@/shared/components/ui/GlassCard.vue';
import TechBadge from '@/shared/components/ui/TechBadge.vue';
import type { FullProject } from '@/features/projects/types/project.types';

interface Props {
  project: FullProject;
}

defineProps<Props>();
</script>

<style scoped>
.full-card {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.full-card__image {
  width: 100%;
  height: 200px;
  overflow: hidden;
  border-radius: var(--radius-md);
  margin-bottom: var(--spacing-md);
  background: rgba(15, 23, 42, 0.5);
}

.full-card__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-base);
}

.full-card:hover .full-card__image img {
  transform: scale(1.05);
}

.full-card__content {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.full-card__title {
  font-size: var(--text-2xl);
  font-weight: 600;
  color: var(--color-text-primary);
  margin-bottom: 12px;
}

.full-card__description {
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-md);
  line-height: 1.6;
  flex: 1;
}

.full-card__links {
  display: flex;
  gap: 12px;
  margin-bottom: var(--spacing-md);
}

.full-card__link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border-radius: var(--radius-sm);
  font-size: var(--text-sm);
  font-weight: 500;
  text-decoration: none;
  transition: all var(--transition-base);
}

.full-card__link--github {
  background: rgba(59, 130, 246, 0.2);
  color: var(--color-accent-blue);
  border: 1px solid rgba(59, 130, 246, 0.3);
}

.full-card__link--github:hover {
  background: rgba(59, 130, 246, 0.3);
  transform: translateY(-2px);
}

.full-card__link--live {
  background: rgba(16, 185, 129, 0.2);
  color: var(--color-accent-green);
  border: 1px solid rgba(16, 185, 129, 0.3);
}

.full-card__link--live:hover {
  background: rgba(16, 185, 129, 0.3);
  transform: translateY(-2px);
}

.full-card__link-icon {
  font-size: 16px;
}

.full-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
</style>
