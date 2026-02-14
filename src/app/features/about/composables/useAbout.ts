import { ref } from 'vue';
import { aboutData } from '@/data/about.data';
import type { AboutData } from '@/features/about/types/about.types';

export const useAbout = () => {
  const data = ref<AboutData>(aboutData);

  const getCurrentExperience = () => {
    return data.value.experiences.find((exp) => exp.current);
  };

  const getTotalYearsOfExperience = (): number => {
    const firstYear = 2021; // Année de début
    const currentYear = new Date().getFullYear();
    return currentYear - firstYear;
  };

  const getSkillsByLevel = (level: 'expert' | 'advanced' | 'intermediate') => {
    return data.value.skills.filter((skill) => skill.level === level);
  };

  return {
    data,
    getCurrentExperience,
    getTotalYearsOfExperience,
    getSkillsByLevel,
  };
};
