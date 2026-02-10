<template>
  <div class="flex flex-col h-full">
    <RequestHeader :method="method" :url="url" :is-loading="isLoading" @send="handleSend" />
    <RequestTabs :method="method" />
  </div>
</template>

<script setup lang="ts">
import RequestHeader from './components/RequestHeader.vue';
import RequestTabs from './components/RequestTabs.vue';
import { useRequest } from './composables/useRequest.ts';
import type { MockResponse } from './composables/useRequest.ts';

const props = defineProps<{
  method: string;
  url: string;
}>();

const emit = defineEmits<{
  response: [response: MockResponse];
}>();

const { isLoading, sendRequest } = useRequest();

const handleSend = async () => {
  try {
    const response = await sendRequest({
      method: props.method,
      url: props.url,
    });
    emit('response', response);
  } catch (error) {
    console.error('Request failed:', error);
  }
};
</script>
