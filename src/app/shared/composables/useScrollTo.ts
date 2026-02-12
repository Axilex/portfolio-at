import { useReducedMotion } from './useReducedMotion';

export const useScrollTo = () => {
  const { prefersReducedMotion } = useReducedMotion();

  const scrollToElement = (elementId: string, offset: number = 0) => {
    const element = document.getElementById(elementId);

    if (!element) {
      console.warn(`Element with id "${elementId}" not found`);
      return;
    }

    const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
    const offsetPosition = elementPosition - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: prefersReducedMotion.value ? 'auto' : 'smooth',
    });
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion.value ? 'auto' : 'smooth',
    });
  };

  return {
    scrollToElement,
    scrollToTop,
  };
};
