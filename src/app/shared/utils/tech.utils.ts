import { techStackData } from '@/data/techStack.data';
import type { Tech } from '@/shared/types/common.types';

export const getTechByName = (name: string): Tech => {
  const tech = techStackData.find((t) => t.name === name);

  if (!tech) {
    console.warn(`Tech "${name}" not found in techStackData. Using fallback.`);
    return {
      name,
      category: 'tool',
      color: 'var(--color-text-secondary)',
    };
  }

  return tech;
};

export const getTechsByNames = (names: string[]): Tech[] => {
  return names.map(getTechByName);
};
