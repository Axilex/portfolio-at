import type { Skill, Experience, Education } from '@/shared/types/common.types';

export interface AboutData {
  bio: {
    title: string;
    subtitle: string;
    description: string[];
    location: string;
    email: string;
    github?: string;
    linkedin?: string;
  };
  skills: Skill[];
  experiences: Experience[];
  education: Education[];
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}
