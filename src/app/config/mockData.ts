import { mockResponses } from '@/data/response';
import type { HttpMethod } from '@shared/types';

export async function mockApiRequest(
  _method: HttpMethod,
  path: string,
  delay = 300
): Promise<{ data: unknown; status: number }> {
  await new Promise((resolve) => setTimeout(resolve, delay));

  const data = mockResponses[path];

  if (!data) {
    return {
      data: { error: 'Endpoint not found', path },
      status: 404,
    };
  }

  if (Math.random() < 0.05) {
    return {
      data: { error: 'Internal server error' },
      status: 500,
    };
  }

  return {
    data,
    status: 200,
  };
}
