import { SkillLevels } from '@/shared/skill-levels.types';

export const mockResponses: Record<string, unknown> = {
  '/v1/profile': {
    name: 'Alexis Telliez',
    role: 'Backend / DevOps Developer',
    bio: "Passionné par l'architecture backend scalable et l'automatisation DevOps.",
    location: 'Croix, France',
    experience_years: 3,
    availability: 'Open to opportunities',
    languages: ['Français', 'Anglais'],
    social: {
      github: 'https://github.com/axilex',
      linkedin: 'https://www.linkedin.com/in/alexis-telliez-b3a41a202/',
    },
  },

  '/v1/profile/skills': {
    backend: [
      { name: 'TypeScript', level: SkillLevels.ADVANCED, years: 3 },
      { name: 'Node.js', level: SkillLevels.ADVANCED, years: 3 },
      { name: 'NestJS', level: SkillLevels.ADVANCED, years: 3 },
      { name: 'Python', level: SkillLevels.ADVANCED, years: 1 },
      { name: 'PostgreSQL', level: SkillLevels.ADVANCED, years: 3 },
      { name: 'Kafka', level: SkillLevels.ADVANCED, years: 3 },
    ],
    devops: [
      { name: 'Docker', level: SkillLevels.ADVANCED, years: 2 },
      { name: 'Kubernetes', level: SkillLevels.ADVANCED, years: 2 },
      { name: 'GitHub Actions', level: SkillLevels.INTERMEDIATE, years: 3 },
      { name: 'Terraform', level: SkillLevels.INTERMEDIATE, years: 1 },
      { name: 'GCP', level: SkillLevels.INTERMEDIATE, years: 3 },
      { name: 'Nginx', level: SkillLevels.INTERMEDIATE, years: 4 },
    ],
    frontend: [
      { name: 'Vue.js', level: SkillLevels.INTERMEDIATE, years: 1 },
      { name: 'Tailwind CSS', level: SkillLevels.ADVANCED, years: 1 },
    ],
  },

  '/v1/experience': [
    {
      id: 'exp-1',
      company: 'Alten',
      position: 'Senior Backend Developer',
      location: 'Paris, France',
      start_date: '2021-03',
      end_date: null,
      current: true,
      description: 'Lead technique sur une plateforme SaaS B2B avec 500k+ utilisateurs actifs.',
      achievements: [
        'Migration architecture monolithique → microservices (Node.js + Kubernetes)',
        'Réduction de 40% du temps de réponse API via optimisation PostgreSQL',
        'Mise en place CI/CD complète (GitHub Actions + ArgoCD)',
      ],
      stack: ['Node.js', 'NestJS', 'PostgreSQL', 'Redis', 'Docker', 'Kubernetes'],
    },
    {
      id: 'exp-2',
      company: 'StartupXYZ',
      position: 'Fullstack Developer',
      location: 'Remote',
      start_date: '2019-06',
      end_date: '2021-02',
      current: false,
      description: "Développement d'une marketplace e-commerce from scratch.",
      achievements: [
        'Architecture REST API complète (Node.js + Express)',
        'Intégration Stripe, SendGrid, AWS S3',
        'Frontend Vue.js + Nuxt.js',
      ],
      stack: ['Node.js', 'Vue.js', 'MongoDB', 'AWS', 'Docker'],
    },
  ],

  '/v1/projects': [
    {
      id: 'proj-1',
      name: 'Portfolio API',
      description: "CV interactif sous forme d'API REST explorable (style Bruno/Postman)",
      status: 'in_progress',
      repo: 'https://github.com/jeandupont/portfolio-api',
      demo: 'https://api.jeandupont.dev',
      stack: ['Vue 3', 'TypeScript', 'Tailwind CSS', 'NestJS', 'PostgreSQL'],
      features: [
        'Interface Bruno-like pour explorer mon CV',
        'Backend NestJS avec vraie API',
        'Déploiement Docker + CI/CD',
      ],
    },
    {
      id: 'proj-2',
      name: 'DevOps Toolkit',
      description: "CLI pour automatiser le provisioning d'infra cloud",
      status: 'completed',
      repo: 'https://github.com/jeandupont/devops-toolkit',
      stack: ['Python', 'Terraform', 'AWS SDK', 'Docker'],
      features: [
        'Création infra multi-cloud en une commande',
        'Templates préconfigurés (VPC, ECS, RDS)',
        'Gestion secrets via Vault',
      ],
    },
    {
      id: 'proj-3',
      name: 'Realtime Chat',
      description: 'Application de messagerie temps réel scalable',
      status: 'completed',
      repo: 'https://github.com/jeandupont/realtime-chat',
      demo: 'https://chat.jeandupont.dev',
      stack: ['Node.js', 'Socket.io', 'Redis', 'React', 'MongoDB'],
      features: ['Messages temps réel (WebSocket)', 'Rooms & channels', 'Historique persisté'],
    },
  ],

  '/v1/education': [
    {
      id: 'edu-1',
      institution: 'École 42',
      degree: 'Cursus Ingénieur Informatique',
      field: 'Computer Science',
      location: 'Paris, France',
      start_date: '2017-09',
      end_date: '2020-06',
      description: 'Formation peer-to-peer orientée projets concrets',
      highlights: [
        'Projets système (shell, malloc, serveur HTTP)',
        'Algorithmie avancée',
        'DevOps & cloud',
      ],
    },
    {
      id: 'edu-2',
      institution: 'Université Paris-Saclay',
      degree: 'Licence Informatique',
      field: 'Computer Science',
      location: 'Orsay, France',
      start_date: '2015-09',
      end_date: '2017-06',
      description: 'Fondamentaux théoriques en informatique',
    },
  ],

  '/v1/contact': {
    email: 'jean.dupont@example.com',
    phone: '+33 6 12 34 56 78',
    location: 'Paris, Île-de-France, France',
    timezone: 'Europe/Paris (CET)',
    availability: {
      status: 'open',
      message: 'Disponible pour missions freelance ou CDI',
      response_time: '< 24h',
    },
    preferred_contact: 'email',
  },

  '/v1/contact/message': {
    success: true,
    message: 'Message envoyé avec succès !',
    id: 'msg_' + Math.random().toString(36).substr(2, 9),
    received_at: new Date().toISOString(),
  },
};
