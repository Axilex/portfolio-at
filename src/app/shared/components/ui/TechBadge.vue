<template>
  <span
    class="tech-badge"
    :style="{
      backgroundColor: colorWithOpacity,
      color: tech.color,
    }"
  >
    {{ tech.name }}
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { Tech } from '@/shared/types/common.types';

interface Props {
  tech: Tech;
}

const props = defineProps<Props>();

const colorWithOpacity = computed(() => {
  return props.tech.color.replace(')', ', 0.2)').replace('var(', 'rgba(');
});
</script>

<style scoped>
.tech-badge {
  display: inline-block;
  padding: 6px 16px;
  border-radius: var(--radius-pill);
  font-size: var(--text-sm);
  font-weight: 500;
  white-space: nowrap;
}
</style>
