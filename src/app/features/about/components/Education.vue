<template>
  <GlassCard>
    <div class="education">
      <h3 class="education__title">Formation</h3>

      <div class="education__list">
        <div v-for="item in education" :key="item.id" class="education__item">
          <div class="education__icon">🎓</div>

          <div class="education__content">
            <h4 class="education__degree">{{ item.degree }}</h4>
            <p class="education__school">{{ item.school }}</p>
            <p class="education__period">{{ item.period }}</p>
            <p v-if="item.description" class="education__description">
              {{ item.description }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </GlassCard>
</template>

<script setup lang="ts">
import GlassCard from '@/shared/components/ui/GlassCard.vue';
import type { Education } from '@/shared/types/common.types';

interface Props {
  education: Education[];
}

defineProps<Props>();
</script>

<style scoped>
.education__title {
  font-size: var(--text-2xl);
  font-weight: 600;
  color: var(--color-text-primary);
  margin-bottom: var(--spacing-md);
}

.education__list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.education__item {
  display: grid;
  grid-template-columns: 60px 1fr;
  gap: var(--spacing-sm);
  padding: var(--spacing-sm);
  background: rgba(255, 255, 255, 0.02);
  border-radius: var(--radius-md);
  border: 1px solid rgba(255, 255, 255, 0.05);
  transition: all var(--transition-base);
}

.education__item:hover {
  background: rgba(255, 255, 255, 0.04);
  border-color: rgba(16, 185, 129, 0.3);
  transform: translateX(4px);
}

.education__icon {
  font-size: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.education__degree {
  font-size: var(--text-xl);
  font-weight: 600;
  color: var(--color-text-primary);
  margin-bottom: 4px;
}

.education__school {
  color: var(--color-accent-green);
  font-weight: 500;
  margin-bottom: 4px;
}

.education__period {
  color: var(--color-text-muted);
  font-size: var(--text-sm);
  font-family: var(--font-mono);
  margin-bottom: 8px;
}

.education__description {
  color: var(--color-text-secondary);
  font-size: var(--text-sm);
  line-height: 1.6;
}
</style>
