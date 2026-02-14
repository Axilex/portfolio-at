<template>
  <GlassCard>
    <div class="skills">
      <h3 class="skills__title">Compétences Techniques</h3>

      <div class="skills__hex-grid">
        <div
          v-for="skill in skills"
          :key="skill.name"
          class="hex-wrapper"
          @mouseenter="activeSkill = skill"
          @mouseleave="activeSkill = null"
        >
          <div class="hex" :style="{ '--hex-color': skill.color, color: skill.color }">
            <div class="hex__content">
              <!-- Utilisation du composant Icon d'Iconify -->
              <Icon :icon="getIcon(skill.name)" class="hex__icon" />
            </div>
            <div
              class="hex__overlay"
              :style="{ height: `${skill.percentage}%`, background: skill.color }"
            ></div>
          </div>
        </div>
      </div>

      <div class="skills__details" :class="{ 'is-active': activeSkill }">
        <template v-if="activeSkill">
          <div class="skill-detail__header">
            <span class="skill-detail__name" :style="{ color: activeSkill.color }">
              {{ activeSkill.name }}
            </span>
            <span class="skill-detail__level">{{ getLevelLabel(activeSkill.level) }}</span>
          </div>
          <div class="skill-detail__bar">
            <div
              class="skill-detail__progress"
              :style="{ width: `${activeSkill.percentage}%`, background: activeSkill.color }"
            ></div>
          </div>
        </template>
        <template v-else>
          <p class="skill-detail__placeholder">Survolez un hexagone pour voir les détails</p>
        </template>
      </div>
    </div>
  </GlassCard>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { Icon } from '@iconify/vue';
import GlassCard from '@/shared/components/ui/GlassCard.vue';
import type { Skill } from '@/shared/types/common.types';
import { TECH_ICONS, DEFAULT_ICON } from '@/shared/assets/icons/tech-icons';

interface Props {
  skills: Skill[];
}

defineProps<Props>();

const activeSkill = ref<Skill | null>(null);

const getLevelLabel = (level: string): string => {
  const labels: Record<string, string> = {
    expert: 'Expert',
    advanced: 'Avancé',
    intermediate: 'Intermédiaire',
  };
  return labels[level] || level;
};

const getIcon = (name: string): string => {
  return TECH_ICONS[name] || DEFAULT_ICON;
};
</script>

<style scoped>
.skills__title {
  font-size: var(--text-2xl);
  font-weight: 600;
  color: var(--color-text-primary);
  margin-bottom: var(--spacing-lg);
  text-align: center;
}

.skills__hex-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 16px;
  margin-bottom: var(--spacing-lg);
  padding: 0 20px;
}

.hex-wrapper {
  width: 100px;
  height: 110px;
  position: relative;
  cursor: pointer;
  transition: transform 0.3s ease;
}

.hex-wrapper:hover {
  transform: translateY(-5px) scale(1.1);
  z-index: 10;
}

.hex {
  width: 100%;
  height: 100%;
  background: rgba(30, 41, 59, 0.8);
  clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  border: 2px solid transparent;
  transition: all 0.3s ease;
}

.hex-wrapper:hover .hex {
  background: rgba(15, 23, 42, 0.9);
  box-shadow: 0 0 20px var(--hex-color);
}

.hex::before {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--hex-color);
  clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
  z-index: -1;
  opacity: 0.2;
  transition: opacity 0.3s ease;
}

.hex-wrapper:hover .hex::before {
  opacity: 1;
}

.hex::after {
  content: '';
  position: absolute;
  inset: 2px;
  background: var(--color-bg-secondary);
  clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
  z-index: -1;
}

.hex__content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  z-index: 2;
  text-align: center;
}

/* Style pour le composant Icon */
.hex__icon {
  width: 32px;
  height: 32px;
  color: currentColor;
}

.hex__overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  opacity: 0.15;
  transition: height 1s ease-out;
  z-index: 1;
}

.skills__details {
  height: 60px;
  background: rgba(15, 23, 42, 0.5);
  border-radius: var(--radius-md);
  padding: 12px 20px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  border: 1px solid rgba(255, 255, 255, 0.05);
  transition: all 0.3s ease;
}

.skills__details.is-active {
  border-color: rgba(255, 255, 255, 0.1);
  background: rgba(15, 23, 42, 0.8);
}

.skill-detail__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.skill-detail__name {
  font-weight: 700;
  font-size: var(--text-base);
}

.skill-detail__level {
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  text-transform: uppercase;
}

.skill-detail__bar {
  height: 4px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: var(--radius-pill);
  overflow: hidden;
}

.skill-detail__progress {
  height: 100%;
  border-radius: var(--radius-pill);
  transition: width 0.3s ease;
}

.skill-detail__placeholder {
  text-align: center;
  color: var(--color-text-muted);
  font-size: var(--text-sm);
  font-style: italic;
}

@media (max-width: 640px) {
  .hex-wrapper {
    width: 80px;
    height: 90px;
  }

  .hex__icon {
    width: 24px;
    height: 24px;
  }
}
</style>
