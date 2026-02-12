<template>
  <span
    class="http-badge"
    :style="{
      backgroundColor: colorWithOpacity,
      color: color,
    }"
  >
    {{ method }}
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { HttpMethod } from '@/shared/types/common.types';
import { HTTP_METHOD_COLORS } from '@/shared/utils/constant';

interface Props {
  method: HttpMethod;
}

const props = defineProps<Props>();

const color = computed(() => HTTP_METHOD_COLORS[props.method] || 'var(--color-text-muted)');

const colorWithOpacity = computed(() => {
  return color.value.replace(')', ', 0.2)').replace('var(', 'rgba(');
});
</script>

<style scoped>
.http-badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: var(--radius-sm);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: 700;
  letter-spacing: 0.5px;
  text-transform: uppercase;
}
</style>
