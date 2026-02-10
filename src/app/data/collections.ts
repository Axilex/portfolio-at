// src/app/data/collections.ts
import type { Collection } from '@shared/types';

export const collections: Collection[] = [
  {
    id: 'profile',
    name: 'Profil',
    endpoints: [
      {
        id: 'get-profile',
        name: 'Obtenir le profil',
        method: 'GET',
        path: '/v1/profile',
        description: 'Récupère les informations complètes du profil',
      },
      {
        id: 'get-contact',
        name: 'Informations de contact',
        method: 'POST',
        path: '/v1/contact',
        description: 'Coordonnées et disponibilité',
      },
    ],
  },
  {
    id: 'experience',
    name: 'Expérience',
    endpoints: [
      {
        id: 'get-experience',
        name: 'Liste des expériences',
        method: 'GET',
        path: '/v1/experience',
        description: 'Récupère toutes les expériences professionnelles',
      },
    ],
  },
  {
    id: 'skills',
    name: 'Compétences',
    endpoints: [
      {
        id: 'get-skills',
        name: 'Toutes les compétences',
        method: 'GET',
        path: '/v1/skills',
        description: 'Compétences techniques par catégorie',
      },
    ],
  },
  {
    id: 'education',
    name: 'Formation',
    endpoints: [
      {
        id: 'get-education',
        name: 'Parcours académique',
        method: 'GET',
        path: '/v1/education',
        description: 'Formation et diplômes',
      },
    ],
  },
  {
    id: 'projects',
    name: 'Projets',
    endpoints: [
      {
        id: 'get-projects',
        name: 'Liste des projets',
        method: 'GET',
        path: '/v1/projects',
        description: 'Projets professionnels et réalisations',
      },
    ],
  },
  {
    id: 'stats',
    name: 'Statistiques',
    endpoints: [
      {
        id: 'get-stats',
        name: 'Statistiques globales',
        method: 'GET',
        path: '/v1/stats',
        description: 'Métriques et statistiques de carrière',
      },
    ],
  },
];
