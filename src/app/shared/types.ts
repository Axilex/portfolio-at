export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export interface Endpoint {
  id: string;
  method: HttpMethod;
  path: string;
  description: string;
  tags?: string[];
}

export interface Collection {
  name: string;
  endpoints: Endpoint[];
}
