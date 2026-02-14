<template>
  <GlassCard>
    <div class="timeline">
      <h3 class="timeline__title">Expérience Professionnelle</h3>

      <div class="timeline__list">
        <div
          v-for="(experience, index) in experiences"
          :key="experience.id"
          class="timeline__item"
          :class="{ 'timeline__item--current': experience.current }"
        >
          <div class="timeline__marker">
            <div class="timeline__dot"></div>
            <div v-if="index < experiences.length - 1" class="timeline__line"></div>
          </div>

          <div class="timeline__content">
            <div class="timeline__header">
              <h4 class="timeline__position">{{ experience.position }}</h4>
              <span v-if="experience.current" class="timeline__badge"> Actuel </span>
            </div>

            <div class="timeline__meta">
              <span class="timeline__company">{{ experience.company }}</span>
              <span class="timeline__period">{{ experience.period }}</span>
            </div>

            <p class="timeline__description">{{ experience.description }}</p>

            <div class="timeline__technologies">
              <span v-for="tech in experience.technologies" :key="tech" class="timeline__tech">
                {{ tech }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </GlassCard>
</template>

<script setup lang="ts">
import GlassCard from '@/shared/components/ui/GlassCard.vue';
import type { Experience } from '@/shared/types/common.types';

interface Props {
  experiences: Experience[];
}

defineProps<Props>();
</script>

<style scoped>
.timeline__title {
  font-size: var(--text-2xl);
  font-weight: 600;
  color: var(--color-text-primary);
  margin-bottom: var(--spacing-lg);
}

.timeline__list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
}

.timeline__item {
  display: grid;
  grid-template-columns: 40px 1fr;
  gap: var(--spacing-md);
}

.timeline__marker {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 4px;
}

.timeline__dot {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--color-accent-green);
  border: 3px solid var(--color-bg-secondary);
  box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.2);
  z-index: 1;
}

.timeline__item--current .timeline__dot {
  background: var(--color-accent-blue);
  box-shadow:
    0 0 0 3px rgba(59, 130, 246, 0.2),
    0 0 20px rgba(59, 130, 246, 0.5);
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
}

.timeline__line {
  width: 2px;
  flex: 1;
  background: linear-gradient(to bottom, var(--color-accent-green), rgba(16, 185, 129, 0.2));
  margin-top: 8px;
}

.timeline__content {
  padding-bottom: var(--spacing-md);
}

.timeline__header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
}

.timeline__position {
  font-size: var(--text-xl);
  font-weight: 600;
  color: var(--color-text-primary);
}

.timeline__badge {
  padding: 4px 12px;
  background: rgba(59, 130, 246, 0.2);
  color: var(--color-accent-blue);
  border-radius: var(--radius-pill);
  font-size: var(--text-xs);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.timeline__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 12px;
  color: var(--color-text-muted);
  font-size: var(--text-sm);
}

.timeline__company {
  font-weight: 600;
  color: var(--color-accent-green);
}

.timeline__period {
  font-family: var(--font-mono);
}

.timeline__description {
  color: var(--color-text-secondary);
  line-height: 1.6;
  margin-bottom: var(--spacing-sm);
}

.timeline__technologies {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.timeline__tech {
  padding: 4px 12px;
  background: rgba(255, 255, 255, 0.05);
  color: var(--color-text-secondary);
  border-radius: var(--radius-sm);
  font-size: var(--text-xs);
  font-family: var(--font-mono);
  border: 1px solid rgba(255, 255, 255, 0.1);
}
</style>
