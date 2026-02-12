export const BREAKPOINTS = {
  mobile: 640,
  tablet: 1024,
  desktop: 1440,
} as const;

export const HTTP_METHOD_COLORS: Record<string, string> = {
  GET: 'var(--color-http-get)',
  POST: 'var(--color-http-post)',
  PUT: 'var(--color-http-put)',
  PATCH: 'var(--color-http-patch)',
  DELETE: 'var(--color-http-delete)',
} as const;

export const TECH_COLORS: Record<string, string> = {
  'Node.js': 'var(--color-accent-green)',
  TypeScript: 'var(--color-accent-blue)',
  Docker: 'var(--color-accent-orange)',
  PostgreSQL: 'var(--color-accent-blue)',
  MongoDB: 'var(--color-accent-green)',
  Redis: 'var(--color-accent-red)',
  GraphQL: 'var(--color-accent-purple)',
  REST: 'var(--color-accent-blue)',
} as const;

export const ANIMATION_CONFIG = {
  scrollThreshold: 0.1,
  staggerDelay: 100,
  duration: 300,
} as const;
