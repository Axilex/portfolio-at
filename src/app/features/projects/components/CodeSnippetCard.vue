<template>
  <GlassCard>
    <div class="code-card">
      <h3 class="code-card__title">{{ project.title }}</h3>
      <p class="code-card__description">{{ project.description }}</p>

      <div class="code-card__snippet">
        <div class="code-card__header">
          <span class="code-card__language">{{ project.language }}</span>
          <button class="code-card__copy" @click="copyCode" :title="copyButtonText">
            <span v-if="!copied">📋</span>
            <span v-else>✅</span>
          </button>
        </div>
        <pre class="code-card__pre"><code>{{ project.codeSnippet }}</code></pre>
      </div>

      <div class="code-card__tags">
        <TechBadge v-for="tag in project.tags" :key="tag.name" :tech="tag" />
      </div>
    </div>
  </GlassCard>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import GlassCard from '@/shared/components/ui/GlassCard.vue';
import TechBadge from '@/shared/components/ui/TechBadge.vue';
import type { CodeProject } from '@/features/projects/types/project.types';

interface Props {
  project: CodeProject;
}

const props = defineProps<Props>();

const copied = ref(false);

const copyButtonText = computed(() => (copied.value ? 'Copié !' : 'Copier le code'));

const copyCode = async () => {
  try {
    await navigator.clipboard.writeText(props.project.codeSnippet);
    copied.value = true;
    setTimeout(() => {
      copied.value = false;
    }, 2000);
  } catch (err) {
    console.error('Erreur lors de la copie:', err);
  }
};
</script>

<style scoped>
.code-card__title {
  font-size: var(--text-2xl);
  font-weight: 600;
  color: var(--color-text-primary);
  margin-bottom: 12px;
}

.code-card__description {
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-md);
  line-height: 1.6;
}

.code-card__snippet {
  margin-bottom: var(--spacing-md);
  background: rgba(15, 23, 42, 0.8);
  border-radius: var(--radius-md);
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.code-card__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 16px;
  background: rgba(15, 23, 42, 0.9);
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.code-card__language {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--color-accent-green);
  text-transform: uppercase;
  letter-spacing: 1px;
  font-weight: 600;
}

.code-card__copy {
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: var(--radius-sm);
  transition: background var(--transition-base);
  font-size: 16px;
}

.code-card__copy:hover {
  background: rgba(255, 255, 255, 0.05);
}

.code-card__pre {
  margin: 0;
  padding: var(--spacing-md);
  overflow-x: auto;
  font-family: var(--font-mono);
  font-size: 13px;
  line-height: 1.6;
}

.code-card__pre code {
  color: var(--color-text-code);
  display: block;
}

/* Scrollbar styling */
.code-card__pre::-webkit-scrollbar {
  height: 8px;
}

.code-card__pre::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.05);
}

.code-card__pre::-webkit-scrollbar-thumb {
  background: rgba(16, 185, 129, 0.3);
  border-radius: 4px;
}

.code-card__pre::-webkit-scrollbar-thumb:hover {
  background: rgba(16, 185, 129, 0.5);
}

.code-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
</style>
