export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type TechCategory = 'language' | 'framework' | 'database' | 'devops' | 'tool';

export interface Tech {
  name: string;
  category: TechCategory;
  color: string;
}

export interface Breakpoint {
  mobile: boolean;
  tablet: boolean;
  desktop: boolean;
  large: boolean;
}

export type SkillLevel = 'expert' | 'advanced' | 'intermediate';

export interface Skill {
  name: string;
  level: SkillLevel;
  percentage: number;
  color: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  period: string;
  description: string;
  technologies: string[];
  current?: boolean;
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  period: string;
  description?: string;
}
