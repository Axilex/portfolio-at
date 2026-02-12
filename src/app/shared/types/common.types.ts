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
