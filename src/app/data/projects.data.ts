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
    githubUrl: 'https://github.com/axilex/portfolio-at',
    liveUrl: 'https://portfolio-at-phi.vercel.app/',
  },
  {
    id: '2',
    type: 'full',
    title: 'Ski 2025 - Liste de Courses Collaborative',
    description:
      "Application web temps réel pour la gestion collaborative d'une liste de courses de vacances au ski. Architecture hybride Firebase avec authentification anonyme/custom token, synchronisation Firestore multi-utilisateurs, et système de catégorisation intelligent. Interface moderne avec planning hebdomadaire des repas et gestion d'état réactive.",
    tags: getTechsByNames(['React', 'TypeScript', 'Firebase', 'Firestore', 'Tailwind CSS', 'Vite']),
  },
];
