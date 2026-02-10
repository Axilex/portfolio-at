<template>
  <div class="flex flex-col h-full bg-[var(--color-app-panel)]">
    <!-- Header avec infos -->
    <div
      class="flex items-center justify-between border-b border-[var(--color-app-border)]"
      style="padding: 12px 24px"
    >
      <!-- Tabs -->
      <div class="flex" style="gap: 20px">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          class="relative font-medium transition-colors"
          :class="
            activeTab === tab.id
              ? 'text-[var(--color-accent-primary)]'
              : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
          "
          style="font-size: 14px; padding: 8px 0"
          @click="activeTab = tab.id"
        >
          {{ tab.label }}
          <div
            v-if="activeTab === tab.id"
            class="absolute bottom-0 left-0 right-0 bg-[var(--color-accent-primary)]"
            style="height: 2px"
          ></div>
        </button>
      </div>

      <!-- Status + metrics -->
      <div v-if="response" class="flex items-center" style="gap: 16px">
        <div class="flex items-center" style="gap: 6px">
          <span class="font-bold" :class="statusColor" style="font-size: 13px">
            {{ response.status }}
          </span>
          <span class="text-[var(--color-text-secondary)]" style="font-size: 13px">
            {{ response.statusText }}
          </span>
        </div>
        <div class="h-4 w-px bg-[var(--color-app-border)]"></div>
        <span class="text-[var(--color-text-secondary)]" style="font-size: 13px">
          ⏱️ {{ response.time }}ms
        </span>
        <div class="h-4 w-px bg-[var(--color-app-border)]"></div>
        <span class="text-[var(--color-text-secondary)]" style="font-size: 13px">
          📦 {{ response.size }}
        </span>
      </div>
    </div>

    <!-- Contenu -->
    <div class="flex-1 overflow-hidden">
      <!-- Pas de réponse -->
      <div
        v-if="!response"
        class="flex flex-col items-center justify-center h-full"
        style="gap: 12px"
      >
        <svg
          style="width: 48px; height: 48px; color: var(--color-text-muted)"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="1.5"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
          />
        </svg>
        <p class="text-[var(--color-text-muted)]" style="font-size: 15px">
          Click <span class="text-[var(--color-accent-primary)] font-semibold">Send</span> to see
          the response
        </p>
      </div>

      <!-- Response Body -->
      <div v-else-if="activeTab === 'body'" class="h-full overflow-y-auto" style="padding: 24px">
        <ResponseBody :data="response.data" />
      </div>

      <!-- Headers -->
      <div v-else-if="activeTab === 'headers'" class="h-full overflow-y-auto" style="padding: 24px">
        <ResponseHeaders :headers="response.headers" />
      </div>

      <!-- Timeline -->
      <div
        v-else-if="activeTab === 'timeline'"
        class="h-full overflow-y-auto"
        style="padding: 24px"
      >
        <ResponseTimeline :time="response.time" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import type { MockResponse } from '@/features/RequestPanel/composables/useRequest';
import ResponseBody from './components/ResponseBody.vue';
import ResponseHeaders from './components/ResponseHeaders.vue';
import ResponseTimeline from './components/ResponseTimeline.vue';

const props = defineProps<{
  response: MockResponse | null;
}>();

const tabs = [
  { id: 'body', label: 'Response' },
  { id: 'headers', label: 'Headers' },
  { id: 'timeline', label: 'Timeline' },
];

const activeTab = ref('body');

const statusColor = computed(() => {
  if (!props.response) return '';
  const status = props.response.status;
  if (status >= 200 && status < 300) return 'text-[var(--color-http-get)]';
  if (status >= 400 && status < 500) return 'text-[var(--color-http-post)]';
  if (status >= 500) return 'text-[var(--color-http-delete)]';
  return 'text-[var(--color-text-secondary)]';
});
</script>
