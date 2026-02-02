<template>
  <div class="h-screen flex bg-[var(--color-app-bg)]">
    <Sidebar @select-endpoint="handleSelectEndpoint" />

    <main class="flex-1 flex items-center justify-center text-[var(--color-text-secondary)]">
      <div v-if="selectedEndpoint" class="text-center">
        <p class="text-sm mb-2">Endpoint sélectionné :</p>
        <p class="text-lg font-semibold text-[var(--color-text-primary)]">
          {{ selectedEndpoint.method }} {{ selectedEndpoint.path }}
        </p>
      </div>
      <p v-else class="text-sm">Sélectionnez un endpoint dans la sidebar</p>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { Sidebar } from '@/features/Sidebar';
import type { Endpoint } from '@shared/types';

const selectedEndpoint = ref<Endpoint | null>(null);

const handleSelectEndpoint = (endpoint: Endpoint) => {
  selectedEndpoint.value = endpoint;
};
</script>
