import { ref, onMounted, onUnmounted } from 'vue';
import type { Breakpoint } from '@/shared/types/common.types';
import { BREAKPOINTS } from '../utils/constant';

export const useResponsive = () => {
  const breakpoint = ref<Breakpoint>({
    mobile: false,
    tablet: false,
    desktop: false,
    large: false,
  });

  const updateBreakpoint = () => {
    const width = window.innerWidth;

    breakpoint.value = {
      mobile: width < BREAKPOINTS.mobile,
      tablet: width >= BREAKPOINTS.mobile && width < BREAKPOINTS.tablet,
      desktop: width >= BREAKPOINTS.tablet && width < BREAKPOINTS.desktop,
      large: width >= BREAKPOINTS.desktop,
    };
  };

  onMounted(() => {
    updateBreakpoint();
    window.addEventListener('resize', updateBreakpoint);
  });

  onUnmounted(() => {
    window.removeEventListener('resize', updateBreakpoint);
  });

  return { breakpoint };
};
