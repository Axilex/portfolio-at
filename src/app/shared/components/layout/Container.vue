<template>
  <div class="container" :class="sizeClass">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

interface Props {
  size?: 'sm' | 'md' | 'lg' | 'full';
}

const props = withDefaults(defineProps<Props>(), {
  size: 'lg',
});

const sizeClass = computed(() => `container--${props.size}`);
</script>

<style scoped>
.container {
  width: 100%;
  margin-left: auto;
  margin-right: auto;
  padding-left: var(--spacing-md);
  padding-right: var(--spacing-md);
}

.container--sm {
  max-width: 640px;
}

.container--md {
  max-width: 1024px;
}

.container--lg {
  max-width: 1400px;
}

.container--full {
  max-width: 100%;
}

@media (min-width: 640px) {
  .container {
    padding-left: 40px;
    padding-right: 40px;
  }
}

@media (min-width: 1024px) {
  .container {
    padding-left: var(--spacing-xl);
    padding-right: var(--spacing-xl);
  }
}
</style>
