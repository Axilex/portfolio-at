export const SECTION_IDS = {
  HERO: 'hero',
  ABOUT: 'about',
  PROJECTS: 'projects',
  TECH_STACK: 'tech-stack',
  ARCHITECTURE: 'architecture',
  CONTACT: 'contact',
} as const;

export type SectionId = (typeof SECTION_IDS)[keyof typeof SECTION_IDS];
