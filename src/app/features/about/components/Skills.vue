<template>
  <GlassCard>
    <div class="skills">
      <h3 class="skills__title">Compétences Techniques</h3>

      <div class="skills__grid">
        <div v-for="skill in skills" :key="skill.name" class="skill">
          <div class="skill__header">
            <span class="skill__name">{{ skill.name }}</span>
            <span class="skill__percentage">{{ skill.percentage }}%</span>
          </div>

          <div class="skill__bar">
            <div
              class="skill__progress"
              :style="{
                width: `${skill.percentage}%`,
                backgroundColor: skill.color,
              }"
            ></div>
          </div>

          <span class="skill__level">{{ getLevelLabel(skill.level) }}</span>
        </div>
      </div>
    </div>
  </GlassCard>
</template>

<script setup lang="ts">
import GlassCard from '@/shared/components/ui/GlassCard.vue';
import type { Skill } from '@/shared/types/common.types';

interface Props {
  skills: Skill[];
}

defineProps<Props>();

const getLevelLabel = (level: string): string => {
  const labels: Record<string, string> = {
    expert: 'Expert',
    advanced: 'Avancé',
    intermediate: 'Intermédiaire',
  };
  return labels[level] || level;
};
</script>

<style scoped>
.skills__title {
  font-size: var(--text-2xl);
  font-weight: 600;
  color: var(--color-text-primary);
  margin-bottom: var(--spacing-md);
}

.skills__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--spacing-md);
}

.skill {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.skill__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.skill__name {
  font-weight: 600;
  color: var(--color-text-primary);
  font-size: var(--text-base);
}

.skill__percentage {
  font-family: var(--font-mono);
  color: var(--color-text-muted);
  font-size: var(--text-sm);
}

.skill__bar {
  height: 8px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: var(--radius-pill);
  overflow: hidden;
  position: relative;
}

.skill__progress {
  height: 100%;
  border-radius: var(--radius-pill);
  transition: width 1s ease-out;
  box-shadow: 0 0 10px currentColor;
}

.skill__level {
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

@media (max-width: 640px) {
  .skills__grid {
    grid-template-columns: 1fr;
  }
}
</style>
