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
        backgroundColor: isActive
          ? methodColor
          : `color-mix(in srgb, ${methodColor} 20%, transparent)`,
        color: isActive ? 'var(--color-text-dark)' : methodColor,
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
import { getMethodColor } from '@/shared/utils';

const props = defineProps<{
  endpoint: Endpoint;
  isActive: boolean;
}>();

const methodColor = computed(() => getMethodColor(props.endpoint.method));
</script>
