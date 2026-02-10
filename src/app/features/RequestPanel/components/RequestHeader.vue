<template>
  <div
    class="flex items-center border-b bg-[var(--color-app-panel)] border-[var(--color-app-border)]"
    style="padding: 16px 24px; gap: 16px"
  >
    <!-- Badge méthode HTTP -->
    <span
      class="text-center rounded-md font-bold uppercase tracking-wider"
      :style="{
        minWidth: '64px',
        padding: '8px 12px',
        fontSize: '12px',
        backgroundColor: methodColor,
        color: 'var(--color-text-dark)',
      }"
    >
      {{ method }}
    </span>

    <!-- URL -->
    <div class="flex-1">
      <input
        type="text"
        :value="url"
        readonly
        class="w-full bg-[var(--color-app-hover)] text-[var(--color-text-primary)] border border-[var(--color-app-border)] rounded-md outline-none"
        style="padding: 10px 16px; font-size: 14px; font-family: 'Consolas', monospace"
      />
    </div>

    <!-- Bouton Send avec animation loading -->
    <button
      @click="handleSend"
      :disabled="isLoading"
      class="bg-[var(--color-accent-primary)] text-[var(--color-text-dark)] font-semibold rounded-md transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
      :class="isLoading ? 'opacity-70' : 'hover:opacity-90'"
      style="padding: 10px 24px; font-size: 14px; gap: 8px"
    >
      <!-- Spinner loading -->
      <svg
        v-if="isLoading"
        class="animate-spin"
        style="width: 16px; height: 16px"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          class="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          stroke-width="4"
        ></circle>
        <path
          class="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        ></path>
      </svg>
      {{ isLoading ? 'Sending...' : 'Send' }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { getMethodColor } from '@/shared/utils';
import { computed } from 'vue';

const props = defineProps<{
  method: string;
  url: string;
  isLoading: boolean;
}>();

const emit = defineEmits<{
  send: [];
}>();

const methodColor = computed(() => getMethodColor(props.method));

const handleSend = () => {
  if (!props.isLoading) {
    emit('send');
  }
};
</script>
