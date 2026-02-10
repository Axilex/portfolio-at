<template>
  <div class="flex flex-col" style="gap: 8px">
    <!-- Headers par défaut (read-only) -->
    <div
      class="flex items-center border-b border-[var(--color-app-border)]"
      style="padding-bottom: 12px; margin-bottom: 8px"
    >
      <span
        class="text-[var(--color-text-muted)]"
        style="font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em"
      >
        Auto-generated
      </span>
    </div>

    <div
      v-for="(header, index) in defaultHeaders"
      :key="`default-${index}`"
      class="flex items-center opacity-60"
      style="gap: 8px"
    >
      <input
        type="checkbox"
        :checked="true"
        disabled
        class="cursor-not-allowed"
        style="width: 16px; height: 16px"
      />
      <input
        type="text"
        :value="header.key"
        readonly
        class="flex-1 bg-[var(--color-app-bg)] text-[var(--color-text-secondary)] border border-[var(--color-app-border)] rounded-md cursor-not-allowed"
        style="padding: 8px 12px; font-size: 13px; font-family: 'Consolas', monospace"
      />
      <input
        type="text"
        :value="header.value"
        readonly
        class="flex-1 bg-[var(--color-app-bg)] text-[var(--color-text-secondary)] border border-[var(--color-app-border)] rounded-md cursor-not-allowed"
        style="padding: 8px 12px; font-size: 13px; font-family: 'Consolas', monospace"
      />
      <div style="width: 32px"></div>
    </div>

    <!-- Headers personnalisés -->
    <div
      class="flex items-center border-b border-[var(--color-app-border)]"
      style="padding: 12px 0 8px 0; margin-top: 16px"
    >
      <span
        class="text-[var(--color-text-muted)]"
        style="font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em"
      >
        Custom Headers
      </span>
    </div>

    <div
      v-for="(header, index) in customHeaders"
      :key="`custom-${index}`"
      class="flex items-center"
      style="gap: 8px"
    >
      <input
        type="checkbox"
        v-model="header.enabled"
        class="cursor-pointer"
        style="width: 16px; height: 16px; accent-color: var(--color-accent-primary)"
      />
      <input
        type="text"
        v-model="header.key"
        placeholder="Header name"
        class="flex-1 bg-[var(--color-app-hover)] text-[var(--color-text-primary)] border border-[var(--color-app-border)] rounded-md outline-none focus:border-[var(--color-accent-primary)] transition-colors"
        style="padding: 8px 12px; font-size: 13px; font-family: 'Consolas', monospace"
      />
      <input
        type="text"
        v-model="header.value"
        placeholder="Value"
        class="flex-1 bg-[var(--color-app-hover)] text-[var(--color-text-primary)] border border-[var(--color-app-border)] rounded-md outline-none focus:border-[var(--color-accent-primary)] transition-colors"
        style="padding: 8px 12px; font-size: 13px; font-family: 'Consolas', monospace"
      />
      <button
        @click="removeHeader(index)"
        class="text-[var(--color-text-muted)] hover:text-[var(--color-http-delete)] transition-colors"
        style="padding: 8px"
      >
        <svg
          style="width: 16px; height: 16px"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
        >
          <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>

    <!-- Bouton add header -->
    <button
      @click="addHeader"
      class="flex items-center text-[var(--color-accent-primary)] hover:text-[var(--color-accent-hover)] transition-colors font-medium self-start"
      style="padding: 8px 12px; font-size: 13px; gap: 6px"
    >
      <svg
        style="width: 16px; height: 16px"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        stroke-width="2.5"
      >
        <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
      </svg>
      Add Header
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

interface Header {
  enabled: boolean;
  key: string;
  value: string;
}

const defaultHeaders = ref([
  { key: 'Content-Type', value: 'application/json' },
  { key: 'Accept', value: 'application/json' },
]);

const customHeaders = ref<Header[]>([
  { enabled: true, key: 'Authorization', value: 'Bearer token123' },
]);

const addHeader = () => {
  customHeaders.value.push({ enabled: true, key: '', value: '' });
};

const removeHeader = (index: number) => {
  customHeaders.value.splice(index, 1);
};
</script>
