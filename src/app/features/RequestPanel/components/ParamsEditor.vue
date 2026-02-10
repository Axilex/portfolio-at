<template>
  <div class="flex flex-col" style="gap: 8px">
    <!-- Liste des params -->
    <div v-for="(param, index) in params" :key="index" class="flex items-center" style="gap: 8px">
      <!-- Checkbox enabled -->
      <input
        type="checkbox"
        v-model="param.enabled"
        class="cursor-pointer"
        style="width: 16px; height: 16px; accent-color: var(--color-accent-primary)"
      />

      <!-- Key -->
      <input
        type="text"
        v-model="param.key"
        placeholder="Key"
        class="flex-1 bg-[var(--color-app-hover)] text-[var(--color-text-primary)] border border-[var(--color-app-border)] rounded-md outline-none focus:border-[var(--color-accent-primary)] transition-colors"
        style="padding: 8px 12px; font-size: 13px; font-family: 'Consolas', monospace"
      />

      <!-- Value -->
      <input
        type="text"
        v-model="param.value"
        placeholder="Value"
        class="flex-1 bg-[var(--color-app-hover)] text-[var(--color-text-primary)] border border-[var(--color-app-border)] rounded-md outline-none focus:border-[var(--color-accent-primary)] transition-colors"
        style="padding: 8px 12px; font-size: 13px; font-family: 'Consolas', monospace"
      />

      <!-- Bouton delete -->
      <button
        @click="removeParam(index)"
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

    <!-- Bouton add param -->
    <button
      @click="addParam"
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
      Add Parameter
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

interface Param {
  enabled: boolean;
  key: string;
  value: string;
}

const params = ref<Param[]>([
  { enabled: true, key: 'page', value: '1' },
  { enabled: true, key: 'limit', value: '10' },
]);

const addParam = () => {
  params.value.push({ enabled: true, key: '', value: '' });
};

const removeParam = (index: number) => {
  params.value.splice(index, 1);
};
</script>
