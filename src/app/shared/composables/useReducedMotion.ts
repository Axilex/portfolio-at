import { ref, onMounted, onUnmounted } from 'vue';
import { checkReducedMotion } from '@/shared/utils/animation.utils';

export const useReducedMotion = () => {
  const prefersReducedMotion = ref(false);
  let mediaQuery: MediaQueryList | null = null;

  const handleChange = (event: MediaQueryListEvent) => {
    prefersReducedMotion.value = event.matches;
  };

  onMounted(() => {
    prefersReducedMotion.value = checkReducedMotion();
    mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    mediaQuery.addEventListener('change', handleChange);
  });

  onUnmounted(() => {
    mediaQuery?.removeEventListener('change', handleChange);
  });

  return { prefersReducedMotion };
};
