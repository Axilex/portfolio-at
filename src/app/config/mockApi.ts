import { mockedResponses, type ResponseData } from '@/data/response';

export interface MockResponse {
  status: number;
  statusText: string;
  data: unknown;
  headers: Record<string, string>;
  time: number;
  size: string;
  displayMode?: 'pretty' | 'json';
}

export interface RequestConfig {
  method: string;
  url: string;
  params?: Record<string, string>;
  headers?: Record<string, string>;
  body?: string;
}

/**
 * Simule une requête API avec un délai aléatoire
 */
export async function mockApiRequest(config: RequestConfig): Promise<MockResponse> {
  // Simuler un délai réseau (200-700ms)
  const delay = Math.floor(Math.random() * 500 + 200);
  await new Promise((resolve) => setTimeout(resolve, delay));

  // Extraire le path
  const path = extractPath(config.url);

  // Récupérer les données mockées depuis response.ts
  const responseData: ResponseData = mockedResponses[path] || {
    data: {
      error: true,
      message: `Endpoint not found: ${path}`,
      availableEndpoints: Object.keys(mockedResponses),
    },
    displayMode: 'json',
  };

  // Calculer la taille de la réponse
  const jsonString = JSON.stringify(responseData.data, null, 2);
  const sizeInBytes = new Blob([jsonString]).size;
  const size = formatSize(sizeInBytes);

  // Simuler une erreur aléatoire (5% de chance)
  const shouldFail = Math.random() < 0.05;
  if (shouldFail) {
    return {
      status: 500,
      statusText: 'Internal Server Error',
      data: {
        error: true,
        message: 'Something went wrong on the server',
      },
      headers: generateHeaders(),
      time: delay,
      size: '0.1KB',
      displayMode: 'json',
    };
  }

  // Déterminer le status selon la méthode et les données
  const status = determineStatus(config.method, responseData.data);

  return {
    status: status.code,
    statusText: status.text,
    data: responseData.data,
    headers: generateHeaders(),
    time: delay,
    size,
    displayMode: responseData.displayMode || 'pretty',
  };
}

/**
 * Extraire le pathname d'une URL complète
 */
function extractPath(url: string): string {
  try {
    const urlObj = new URL(url);
    return urlObj.pathname;
  } catch {
    // Si ce n'est pas une URL complète, retourner tel quel
    return url.startsWith('/') ? url : `/${url}`;
  }
}

/**
 * Formater la taille en bytes/KB/MB
 */
function formatSize(bytes: number): string {
  if (bytes < 1024) {
    return `${bytes}B`;
  } else if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)}KB`;
  } else {
    return `${(bytes / (1024 * 1024)).toFixed(1)}MB`;
  }
}

/**
 * Générer des headers HTTP réalistes
 */
function generateHeaders(): Record<string, string> {
  return {
    'Content-Type': 'application/json; charset=utf-8',
    'X-Response-Time': `${Math.floor(Math.random() * 100 + 50)}ms`,
    'X-Powered-By': 'Portfolio API v1.0',
    'Access-Control-Allow-Origin': '*',
    'Cache-Control': 'no-cache',
    Date: new Date().toUTCString(),
  };
}

/**
 * Déterminer le status HTTP selon la méthode et les données
 */
function determineStatus(method: string, data: unknown): { code: number; text: string } {
  // Si les données contiennent une erreur
  if (
    typeof data === 'object' &&
    data !== null &&
    'error' in data &&
    (data as { error?: boolean }).error
  ) {
    return { code: 404, text: 'Not Found' };
  }

  // Status selon la méthode
  switch (method.toUpperCase()) {
    case 'GET':
      return { code: 200, text: 'OK' };
    case 'POST':
      return { code: 201, text: 'Created' };
    case 'PUT':
    case 'PATCH':
      return { code: 200, text: 'OK' };
    case 'DELETE':
      return { code: 204, text: 'No Content' };
    default:
      return { code: 200, text: 'OK' };
  }
}
