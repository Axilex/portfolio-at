<template>
  <div class="flex flex-col h-full bg-[var(--color-app-panel)]">
    <!-- Onglets -->
    <div class="flex border-b border-[var(--color-app-border)]" style="padding: 0 24px">
      <button
        v-for="tab in tabs"
        :key="tab"
        class="relative font-medium transition-colors"
        :class="
          activeTab === tab
            ? 'text-[var(--color-accent-primary)]'
            : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
        "
        style="padding: 12px 16px; font-size: 14px"
        @click="activeTab = tab"
      >
        {{ tab }}
        <div
          v-if="activeTab === tab"
          class="absolute bottom-0 left-0 right-0 bg-[var(--color-accent-primary)]"
          style="height: 2px"
        ></div>
      </button>
    </div>

    <!-- Contenu des tabs -->
    <div class="flex-1 overflow-y-auto" style="padding: 24px">
      <!-- Params -->
      <ParamsEditor v-if="activeTab === 'Params'" />

      <!-- Body -->
      <BodyEditor v-if="activeTab === 'Body'" :method="method" />

      <!-- Headers -->
      <HeadersEditor v-if="activeTab === 'Headers'" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import ParamsEditor from './ParamsEditor.vue';
import BodyEditor from './BodyEditor.vue';
import HeadersEditor from './HeadersEditor.vue';

defineProps<{
  method: string;
}>();

const tabs = ['Params', 'Body', 'Headers'];
const activeTab = ref('Params');
</script>
