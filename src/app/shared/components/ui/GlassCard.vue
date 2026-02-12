<template>
  <div class="glass-card" :class="{ 'is-hoverable': hoverable }" :style="{ padding: paddingSize }">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

interface Props {
  hoverable?: boolean;
  padding?: 'sm' | 'md' | 'lg';
}

const props = withDefaults(defineProps<Props>(), {
  hoverable: true,
  padding: 'md',
});

const paddingSize = computed(() => {
  const sizes = {
    sm: 'var(--spacing-sm)',
    md: 'var(--spacing-md)',
    lg: '32px',
  };
  return sizes[props.padding];
});
</script>

<style scoped>
.glass-card:not(.is-hoverable):hover {
  transform: none;
  border-color: rgba(255, 255, 255, 0.1);
}
</style>
