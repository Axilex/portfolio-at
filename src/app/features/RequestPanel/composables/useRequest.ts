import { ref } from 'vue';
import { mockApiRequest } from '@/config/mockApi';
import type { MockResponse, RequestConfig } from '@/config/mockApi';

export function useRequest() {
  const isLoading = ref(false);
  const response = ref<MockResponse | null>(null);
  const error = ref<string | null>(null);

  const sendRequest = async (config: RequestConfig): Promise<MockResponse> => {
    isLoading.value = true;
    error.value = null;

    try {
      const result = await mockApiRequest(config);
      response.value = result;
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Request failed';
      error.value = errorMessage;
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  const reset = () => {
    response.value = null;
    error.value = null;
    isLoading.value = false;
  };

  return {
    isLoading,
    response,
    error,
    sendRequest,
    reset,
  };
}

// Ré-exporter les types
export type { MockResponse, RequestConfig } from '@/config/mockApi';
