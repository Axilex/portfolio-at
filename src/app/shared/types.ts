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

// Type pour représenter n'importe quelle valeur JSON valide
export type JsonPrimitive = string | number | boolean | null;
export type JsonArray = JsonValue[];
export type JsonObject = { [key: string]: JsonValue };
export type JsonValue = JsonPrimitive | JsonObject | JsonArray;
