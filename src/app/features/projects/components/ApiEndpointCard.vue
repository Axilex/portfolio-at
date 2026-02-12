<template>
  <GlassCard>
    <div class="api-card">
      <h3 class="api-card__title">{{ project.title }}</h3>
      <p class="api-card__description">{{ project.description }}</p>

      <div class="api-card__endpoints">
        <div
          v-for="endpoint in project.endpoints"
          :key="`${endpoint.method}-${endpoint.path}`"
          class="endpoint"
        >
          <HttpMethodBadge :method="endpoint.method" />
          <code class="endpoint__path">{{ endpoint.path }}</code>
          <span class="endpoint__description">{{ endpoint.description }}</span>
        </div>
      </div>

      <div class="api-card__tags">
        <TechBadge v-for="tag in project.tags" :key="tag.name" :tech="tag" />
      </div>
    </div>
  </GlassCard>
</template>

<script setup lang="ts">
import GlassCard from '@/shared/components/ui/GlassCard.vue';
import HttpMethodBadge from '@/shared/components/ui/HttpMethodBadge.vue';
import TechBadge from '@/shared/components/ui/TechBadge.vue';
import type { ApiProject } from '@/features/projects/types/project.types';

interface Props {
  project: ApiProject;
}

defineProps<Props>();
</script>

<style scoped>
.api-card__title {
  font-size: var(--text-2xl);
  font-weight: 600;
  color: var(--color-text-primary);
  margin-bottom: 12px;
}

.api-card__description {
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-md);
  line-height: 1.6;
}

.api-card__endpoints {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: var(--spacing-md);
}

.endpoint {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: rgba(15, 23, 42, 0.5);
  border-radius: var(--radius-sm);
}

.endpoint__path {
  font-family: var(--font-mono);
  color: var(--color-text-code);
  font-size: var(--text-sm);
  flex-shrink: 0;
}

.endpoint__description {
  color: var(--color-text-muted);
  font-size: var(--text-sm);
}

.api-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
</style>
