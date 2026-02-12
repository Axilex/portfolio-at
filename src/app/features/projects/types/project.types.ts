import type { HttpMethod, Tech } from '@/shared/types/common.types';

export type ProjectType = 'api' | 'architecture' | 'code' | 'full';

export interface ApiEndpoint {
  method: HttpMethod;
  path: string;
  description: string;
}

export interface ProjectBase {
  id: string;
  title: string;
  description: string;
  tags: Tech[];
  type: ProjectType;
}

export interface ApiProject extends ProjectBase {
  type: 'api';
  endpoints: ApiEndpoint[];
  baseUrl?: string;
}

export interface ArchitectureProject extends ProjectBase {
  type: 'architecture';
  diagramSvg: string;
}

export interface CodeProject extends ProjectBase {
  type: 'code';
  codeSnippet: string;
  language: string;
}

export interface FullProject extends ProjectBase {
  type: 'full';
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
}

export type Project = ApiProject | ArchitectureProject | CodeProject | FullProject;
