<template>
  <div class="flex flex-col h-full">
    <!-- Type selector -->
    <div
      class="flex items-center border-b border-[var(--color-app-border)]"
      style="padding: 12px 0; gap: 16px"
    >
      <button
        v-for="type in bodyTypes"
        :key="type"
        @click="selectedType = type"
        class="font-medium transition-colors"
        :class="
          selectedType === type
            ? 'text-[var(--color-accent-primary)]'
            : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
        "
        style="font-size: 13px"
      >
        {{ type }}
      </button>
    </div>

    <!-- JSON Editor -->
    <div v-if="selectedType === 'JSON'" class="flex-1" style="padding-top: 16px">
      <textarea
        v-model="jsonBody"
        placeholder='{\n  "key": "value"\n}'
        class="w-full h-full bg-[var(--color-app-hover)] text-[var(--color-text-primary)] border border-[var(--color-app-border)] rounded-md outline-none focus:border-[var(--color-accent-primary)] transition-colors resize-none"
        style="padding: 12px; font-size: 13px; font-family: 'Consolas', monospace; line-height: 1.6"
      ></textarea>
    </div>

    <!-- None -->
    <div v-else-if="selectedType === 'None'" class="flex-1 flex items-center justify-center">
      <p class="text-[var(--color-text-muted)]" style="font-size: 14px">
        This request does not have a body
      </p>
    </div>

    <!-- Form-data (placeholder) -->
    <div v-else class="flex-1 flex items-center justify-center">
      <p class="text-[var(--color-text-muted)]" style="font-size: 14px">
        {{ selectedType }} editor coming soon...
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

const props = defineProps<{
  method: string;
}>();

const bodyTypes = computed(() => {
  if (props.method === 'GET') {
    return ['None'];
  }
  return ['None', 'JSON', 'Form-data', 'Raw'];
});

const selectedType = ref('None');

const jsonBody = ref(`{
  "name": "John Doe",
  "email": "john@example.com"
}`);
</script>
