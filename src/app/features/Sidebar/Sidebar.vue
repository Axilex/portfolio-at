<template>
  <aside
    class="flex flex-col border-r bg-[var(--color-app-sidebar)] border-[var(--color-app-border)]"
    style="width: 340px"
  >
    <!-- Header -->
    <header class="border-b border-[var(--color-app-border)]" style="padding: 24px 24px">
      <h1
        class="font-semibold text-[var(--color-text-primary)]"
        style="font-size: var(--font-header-title); margin-bottom: 8px"
      >
        Portfolio API
      </h1>
      <p class="text-[var(--color-text-muted)]" style="font-size: var(--font-header-subtitle)">
        CV Interactif Backend/DevOps
      </p>
    </header>

    <!-- Collections -->
    <div class="flex-1 overflow-y-auto" style="padding: 16px 0">
      <CollectionGroup
        v-for="(collection, index) in collections"
        :key="collection.name"
        :collection="collection"
        :is-open="openCollectionIndex === index"
        @toggle="toggleCollection(index)"
        @select-endpoint="handleSelectEndpoint"
      />
    </div>
  </aside>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { collections } from '@/data/collections';
import CollectionGroup from './components/CollectionGroup.vue';
import type { Endpoint } from '@shared/types';

const emit = defineEmits<{
  selectEndpoint: [endpoint: Endpoint];
}>();

const openCollectionIndex = ref<number | null>(0);

const toggleCollection = (index: number) => {
  openCollectionIndex.value = openCollectionIndex.value === index ? null : index;
};

const handleSelectEndpoint = (endpoint: Endpoint) => {
  emit('selectEndpoint', endpoint);
};
</script>
