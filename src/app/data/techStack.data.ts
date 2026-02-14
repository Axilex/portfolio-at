import type { Tech } from '@/shared/types/common.types';

export const techStackData: Tech[] = [
  // Frameworks Backend
  { name: 'NestJS', category: 'framework', color: 'var(--color-accent-red)' },
  { name: 'Express', category: 'framework', color: 'var(--color-text-secondary)' },

  // Languages
  { name: 'Node.js', category: 'language', color: 'var(--color-accent-green)' },
  { name: 'TypeScript', category: 'language', color: 'var(--color-accent-blue)' },
  { name: 'JavaScript', category: 'language', color: 'var(--color-accent-orange)' },

  // Databases
  { name: 'PostgreSQL', category: 'database', color: 'var(--color-accent-blue)' },
  { name: 'MongoDB', category: 'database', color: 'var(--color-accent-green)' },
  { name: 'Redis', category: 'database', color: 'var(--color-accent-red)' },

  // ORM
  { name: 'TypeORM', category: 'framework', color: 'var(--color-accent-orange)' },
  { name: 'Prisma', category: 'framework', color: 'var(--color-accent-blue)' },

  // Message Brokers
  { name: 'Kafka', category: 'tool', color: 'var(--color-accent-purple)' },

  // Frontend
  { name: 'Vue.js', category: 'framework', color: 'var(--color-accent-green)' },

  // DevOps
  { name: 'Docker', category: 'devops', color: 'var(--color-accent-blue)' },
  { name: 'Kubernetes', category: 'devops', color: 'var(--color-accent-blue)' },
  { name: 'GitHub Actions', category: 'devops', color: 'var(--color-text-secondary)' },

  // Monitoring & Security
  { name: 'DataDog', category: 'tool', color: 'var(--color-accent-purple)' },
  { name: 'Vault', category: 'tool', color: 'var(--color-accent-orange)' },
  { name: 'GCS', category: 'tool', color: 'var(--color-accent-blue)' },

  // Tools
  { name: 'REST API', category: 'tool', color: 'var(--color-accent-blue)' },
  { name: 'GraphQL', category: 'tool', color: 'var(--color-accent-purple)' },
  { name: 'Conduktor', category: 'tool', color: 'var(--color-accent-purple)' },
  { name: 'Microservices', category: 'tool', color: 'var(--color-accent-orange)' },
  { name: 'Outbox Pattern', category: 'tool', color: 'var(--color-accent-green)' },

  { name: 'Tailwind CSS', category: 'framework', color: 'var(--color-accent-blue)' },
  { name: 'Vite', category: 'tool', color: 'var(--color-accent-purple)' },
];
