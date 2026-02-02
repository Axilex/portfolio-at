<template>
  <div style="margin-bottom: 12px">
    <!-- Header -->
    <button
      class="w-full flex items-center justify-between text-[var(--color-text-secondary)] hover:bg-[var(--color-app-hover)] transition-colors font-semibold"
      style="padding: 14px 24px; font-size: var(--font-group-title)"
      @click="emit('toggle')"
    >
      <div class="flex items-center" style="gap: 12px">
        <svg
          class="transition-transform duration-150"
          :class="{ 'rotate-90': isOpen }"
          :style="{ color: 'var(--color-text-muted)' }"
          style="width: 16px; height: 16px"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2.5"
        >
          <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
        </svg>
        <span class="uppercase tracking-wider">{{ collection.name }}</span>
      </div>

      <span
        class="text-[var(--color-text-muted)] font-normal"
        style="font-size: var(--font-counter)"
      >
        {{ collection.endpoints.length }}
      </span>
    </button>

    <!-- Items -->
    <transition
      enter-active-class="transition-all duration-150 ease-out overflow-hidden"
      leave-active-class="transition-all duration-150 ease-in overflow-hidden"
      enter-from-class="opacity-0 max-h-0"
      enter-to-class="opacity-100 max-h-[600px]"
      leave-from-class="opacity-100 max-h-[600px]"
      leave-to-class="opacity-0 max-h-0"
    >
      <div v-show="isOpen" style="padding: 8px 0">
        <CollectionItem
          v-for="endpoint in collection.endpoints"
          :key="endpoint.id"
          :endpoint="endpoint"
          :is-active="activeEndpointId === endpoint.id"
          @click="handleSelectEndpoint(endpoint)"
        />
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import CollectionItem from './CollectionItem.vue';
import type { Collection, Endpoint } from '@shared/types';

const props = defineProps<{
  collection: Collection;
  isOpen: boolean;
}>();

const emit = defineEmits<{
  toggle: [];
  selectEndpoint: [endpoint: Endpoint];
}>();

const activeEndpointId = ref<string | null>(null);

const handleSelectEndpoint = (endpoint: Endpoint) => {
  activeEndpointId.value = endpoint.id;
  emit('selectEndpoint', endpoint);
};
</script>
