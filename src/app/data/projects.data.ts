import type { Project } from '@/features/projects/types/project.types';
import { getTechsByNames } from '@/shared/utils/tech.utils';

export const projectsData: Project[] = [
  {
    id: '1',
    type: 'full',
    title: 'Portfolio Backend Developer',
    description:
      "Portfolio moderne dark-themed développé avec Vue 3 et Tailwind CSS v4, mettant en avant l'expertise backend à travers des visualisations interactives, architecture hexagonale pour les compétences, et design system complet respectant les principes SOLID",
    tags: getTechsByNames(['Vue.js', 'TypeScript', 'Tailwind CSS', 'Vite']),
    githubUrl: 'https://github.com/alexis-telliez/portfolio',
    liveUrl: 'https://alexis-telliez.dev', // Remplace par ton URL de déploiement
  },
];
