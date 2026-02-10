<template>
  <div class="flex flex-col">
    <div
      class="flex items-center border-b border-[var(--color-app-border)]"
      style="padding-bottom: 12px; margin-bottom: 16px"
    >
      <span
        class="text-[var(--color-text-muted)]"
        style="font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em"
      >
        Response Headers ({{ headerCount }})
      </span>
    </div>

    <div class="flex flex-col" style="gap: 1px">
      <div
        v-for="(value, key) in headers"
        :key="key"
        class="flex items-start bg-[var(--color-app-hover)] hover:bg-[var(--color-app-border)] transition-colors"
        style="padding: 12px 16px; gap: 24px"
      >
        <span
          class="font-semibold text-[var(--color-accent-primary)]"
          style="font-size: 13px; min-width: 220px; font-family: 'Consolas', monospace"
        >
          {{ key }}
        </span>
        <span
          class="text-[var(--color-text-primary)] flex-1"
          style="font-size: 13px; font-family: 'Consolas', monospace; word-break: break-all"
        >
          {{ value }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  headers: Record<string, string>;
}>();

const headerCount = computed(() => Object.keys(props.headers).length);
</script>
