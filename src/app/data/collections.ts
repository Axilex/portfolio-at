import { Collection } from '@/shared/types';

export const collections: Collection[] = [
  {
    name: 'PROFIL',
    endpoints: [
      {
        id: 'profile-get',
        method: 'GET',
        path: '/v1/profile',
        description: 'Obtenir les informations du profil',
        tags: ['public'],
      },
      {
        id: 'profile-skills-get',
        method: 'GET',
        path: '/v1/profile/skills',
        description: 'Liste des compétences techniques',
        tags: ['public'],
      },
    ],
  },
  {
    name: 'EXPÉRIENCE',
    endpoints: [
      {
        id: 'experience-get',
        method: 'GET',
        path: '/v1/experience',
        description: 'Historique professionnel',
        tags: ['public'],
      },
    ],
  },
  {
    name: 'PROJETS',
    endpoints: [
      {
        id: 'projects-get',
        method: 'GET',
        path: '/v1/projects',
        description: 'Liste des projets réalisés',
        tags: ['public'],
      },
    ],
  },
  {
    name: 'FORMATION',
    endpoints: [
      {
        id: 'education-get',
        method: 'GET',
        path: '/v1/education',
        description: 'Parcours académique',
        tags: ['public'],
      },
    ],
  },
  {
    name: 'CONTACT',
    endpoints: [
      {
        id: 'contact-get',
        method: 'GET',
        path: '/v1/contact',
        description: 'Informations de contact',
        tags: ['public'],
      },
      {
        id: 'contact-message-post',
        method: 'POST',
        path: '/v1/contact/message',
        description: 'Envoyer un message',
        tags: ['public'],
      },
    ],
  },
];
