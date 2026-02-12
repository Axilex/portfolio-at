import { ANIMATION_CONFIG } from './constant';

export interface AnimationOptions {
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
}

export const createObserver = (
  callback: IntersectionObserverCallback,
  options: AnimationOptions = {}
): IntersectionObserver => {
  const { threshold = ANIMATION_CONFIG.scrollThreshold, rootMargin = '0px' } = options;

  return new IntersectionObserver(callback, {
    threshold,
    rootMargin,
  });
};

export const staggerAnimation = (
  elements: HTMLElement[],
  delay: number = ANIMATION_CONFIG.staggerDelay
): void => {
  elements.forEach((el, index) => {
    el.style.transitionDelay = `${index * delay}ms`;
  });
};

export const checkReducedMotion = (): boolean => {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};
