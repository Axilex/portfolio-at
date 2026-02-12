import type { Tech } from '@/shared/types/common.types';

export const techStackData: Tech[] = [
  { name: 'Node.js', category: 'language', color: 'var(--color-accent-green)' },
  { name: 'TypeScript', category: 'language', color: 'var(--color-accent-blue)' },
  { name: 'Express', category: 'framework', color: 'var(--color-text-secondary)' },
  { name: 'NestJS', category: 'framework', color: 'var(--color-accent-red)' },
  { name: 'PostgreSQL', category: 'database', color: 'var(--color-accent-blue)' },
  { name: 'MongoDB', category: 'database', color: 'var(--color-accent-green)' },
  { name: 'Redis', category: 'database', color: 'var(--color-accent-red)' },
  { name: 'Docker', category: 'devops', color: 'var(--color-accent-blue)' },
  { name: 'Kubernetes', category: 'devops', color: 'var(--color-accent-blue)' },
  { name: 'GraphQL', category: 'tool', color: 'var(--color-accent-purple)' },
  { name: 'REST API', category: 'tool', color: 'var(--color-accent-blue)' },
  { name: 'Microservices', category: 'tool', color: 'var(--color-accent-orange)' },
];
