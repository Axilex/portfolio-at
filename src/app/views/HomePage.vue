<template>
  <div class="flex h-screen bg-[var(--color-app-bg)]">
    <!-- Sidebar -->
    <Sidebar @select-endpoint="handleSelectEndpoint" />

    <!-- Main content -->
    <div class="flex-1 flex flex-col">
      <!-- Si aucun endpoint sélectionné -->
      <div v-if="!selectedEndpoint" class="flex items-center justify-center h-full">
        <div class="text-center">
          <p class="text-[var(--color-text-muted)]" style="font-size: 16px">
            Sélectionne un endpoint pour commencer
          </p>
        </div>
      </div>

      <!-- Si endpoint sélectionné : split view -->
      <template v-else>
        <!-- Request Panel (haut) -->
        <div class="h-1/2 border-b border-[var(--color-app-border)]">
          <RequestPanel
            :method="selectedEndpoint.method"
            :url="`https://api.portfolio.dev${selectedEndpoint.path}`"
            @response="handleResponse"
          />
        </div>

        <!-- Response Panel (bas) -->
        <div class="h-1/2">
          <ResponsePanel :response="response" />
        </div>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { Sidebar } from '@/features/Sidebar';
import { RequestPanel } from '@/features/RequestPanel';
import { ResponsePanel } from '@/features/ResponsePanel';
import type { Endpoint } from '@shared/types';
import type { MockResponse } from '@/features/RequestPanel/composables/useRequest';

const selectedEndpoint = ref<Endpoint | null>(null);
const response = ref<MockResponse | null>(null);

const handleSelectEndpoint = (endpoint: Endpoint) => {
  selectedEndpoint.value = endpoint;
  response.value = null;
};

const handleResponse = (newResponse: MockResponse) => {
  response.value = newResponse;
};
</script>
