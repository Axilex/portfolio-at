import type { AboutData } from '@/features/about/types/about.types';

export const aboutData: AboutData = {
  bio: {
    title: 'Backend Developer',
    subtitle: "Passionné par l'architecture et les systèmes distribués",
    description: [
      "Développeur backend avec plus de 5 ans d'expérience dans la conception et le développement d'APIs RESTful et GraphQL scalables.",
      "Spécialisé dans Node.js, TypeScript et les architectures microservices. J'ai une forte expertise en optimisation de performances, design patterns et principes SOLID.",
      "Passionné par les technologies cloud natives (Docker, Kubernetes) et les bonnes pratiques DevOps. J'aime résoudre des problèmes complexes et construire des systèmes robustes et maintenables.",
    ],
    location: 'Paris, France',
    email: 'contact@example.com',
    github: 'https://github.com/username',
    linkedin: 'https://linkedin.com/in/username',
  },
  skills: [
    { name: 'Node.js', level: 'expert', percentage: 95, color: 'var(--color-accent-green)' },
    { name: 'TypeScript', level: 'expert', percentage: 90, color: 'var(--color-accent-blue)' },
    { name: 'PostgreSQL', level: 'advanced', percentage: 85, color: 'var(--color-accent-blue)' },
    { name: 'MongoDB', level: 'advanced', percentage: 80, color: 'var(--color-accent-green)' },
    { name: 'Docker', level: 'advanced', percentage: 85, color: 'var(--color-accent-orange)' },
    {
      name: 'Kubernetes',
      level: 'intermediate',
      percentage: 70,
      color: 'var(--color-accent-blue)',
    },
    { name: 'GraphQL', level: 'advanced', percentage: 80, color: 'var(--color-accent-purple)' },
    { name: 'Redis', level: 'advanced', percentage: 75, color: 'var(--color-accent-red)' },
  ],
  experiences: [
    {
      id: '1',
      company: 'Tech Corp',
      position: 'Senior Backend Developer',
      period: '2023 - Présent',
      current: true,
      description:
        "Conception et développement d'une plateforme e-commerce microservices gérant 10M+ de requêtes/jour. Migration progressive d'un monolithe vers une architecture distribuée.",
      technologies: ['Node.js', 'TypeScript', 'PostgreSQL', 'Redis', 'Docker', 'Kubernetes'],
    },
    {
      id: '2',
      company: 'Startup Innovation',
      position: 'Backend Developer',
      period: '2021 - 2023',
      description:
        "Développement d'APIs RESTful et GraphQL pour une application SaaS. Mise en place de CI/CD et monitoring avec Prometheus/Grafana.",
      technologies: ['Node.js', 'Express', 'MongoDB', 'GraphQL', 'Docker'],
    },
    {
      id: '3',
      company: 'Digital Agency',
      position: 'Junior Backend Developer',
      period: '2019 - 2021',
      description:
        "Développement de backends pour applications web et mobiles. Intégration d'APIs tierces et optimisation de performances.",
      technologies: ['Node.js', 'MySQL', 'REST API'],
    },
  ],
  education: [
    {
      id: '1',
      school: "École d'Ingénieurs",
      degree: 'Master en Informatique',
      period: '2017 - 2019',
      description: 'Spécialisation en systèmes distribués et architecture logicielle',
    },
    {
      id: '2',
      school: 'Université Paris',
      degree: 'Licence Informatique',
      period: '2014 - 2017',
    },
  ],
};
