<template>
  <button
    class="w-full flex items-center transition-all duration-100 text-left group"
    :class="[isActive ? 'bg-[var(--color-app-hover)]' : 'hover:bg-[var(--color-app-hover)]']"
    style="padding: 14px 24px 14px 48px; gap: 16px"
  >
    <!-- Badge -->
    <span
      class="text-center rounded-md font-bold uppercase tracking-wider transition-all"
      :style="{
        minWidth: '64px',
        padding: '6px 12px',
        fontSize: 'var(--font-badge)',
        backgroundColor: isActive ? methodColor : `${methodColor}20`,
        color: isActive ? '#1a1a1a' : methodColor,
      }"
    >
      {{ endpoint.method }}
    </span>

    <!-- Path -->
    <span
      class="flex-1 truncate transition-colors"
      :class="
        isActive
          ? 'text-[var(--color-text-primary)] font-medium'
          : 'text-[var(--color-text-secondary)] group-hover:text-[var(--color-text-primary)]'
      "
      :style="{ fontSize: 'var(--font-item-path)' }"
    >
      {{ endpoint.path }}
    </span>
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { Endpoint } from '@shared/types';

const props = defineProps<{
  endpoint: Endpoint;
  isActive: boolean;
}>();

const methodColor = computed(() => {
  const method = props.endpoint.method.toLowerCase();
  switch (method) {
    case 'get':
      return '#4ade80';
    case 'post':
      return '#fbbf24';
    case 'put':
      return '#60a5fa';
    case 'patch':
      return '#c084fc';
    case 'delete':
      return '#f87171';
    default:
      return '#9d9d9d';
  }
});
</script>
