import { ref, onMounted, onUnmounted, type Ref } from 'vue';
import { createObserver, checkReducedMotion } from '@/shared/utils/animation.utils';

export const useScrollAnimation = (
  elementRef: Ref<HTMLElement | null>,
  options = { once: true }
) => {
  const isVisible = ref(false);
  let observer: IntersectionObserver | null = null;

  const setupObserver = () => {
    if (!elementRef.value || checkReducedMotion()) {
      isVisible.value = true;
      return;
    }

    observer = createObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          isVisible.value = true;

          if (options.once && observer) {
            observer.disconnect();
          }
        } else if (!options.once) {
          isVisible.value = false;
        }
      });
    });

    observer.observe(elementRef.value);
  };

  onMounted(() => {
    setupObserver();
  });

  onUnmounted(() => {
    observer?.disconnect();
  });

  return { isVisible };
};
