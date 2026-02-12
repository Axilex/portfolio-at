<template>
  <section
    ref="sectionRef"
    :id="id"
    class="section"
    :class="[variantClass, { 'is-visible': isVisible }]"
  >
    <slot />
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useScrollAnimation } from '@/shared/composables/useScrollAnimation';

interface Props {
  variant?: 'hero' | 'content';
  id?: string;
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'content',
});

const sectionRef = ref<HTMLElement | null>(null);
const { isVisible } = useScrollAnimation(sectionRef);

const variantClass = computed(() => `section--${props.variant}`);
</script>

<style scoped>
.section {
  opacity: 0;
  transform: translateY(32px);
  transition:
    opacity var(--transition-base),
    transform var(--transition-base);
}

.section.is-visible {
  opacity: 1;
  transform: translateY(0);
}

.section--hero {
  padding-top: 60px;
  padding-bottom: 60px;
  min-height: 100vh;
  display: flex;
  align-items: center;
}

.section--content {
  padding-top: 40px;
  padding-bottom: 40px;
}

@media (min-width: 640px) {
  .section--hero {
    padding-top: 80px;
    padding-bottom: 80px;
  }

  .section--content {
    padding-top: 60px;
    padding-bottom: 60px;
  }
}

@media (min-width: 1024px) {
  .section--hero {
    padding-top: 120px;
    padding-bottom: 120px;
  }

  .section--content {
    padding-top: var(--spacing-xl);
    padding-bottom: var(--spacing-xl);
  }
}
</style>
