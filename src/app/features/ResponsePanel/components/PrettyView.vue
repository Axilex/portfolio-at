<template>
  <div class="flex flex-col" style="gap: 16px">
    <!-- Top-level array -->
    <template v-if="isArray">
      <PrettyCard
        v-for="(item, index) in data"
        :key="index"
        :data="item"
        :title="`Item ${index + 1}`"
      />
    </template>

    <!-- Top-level object -->
    <PrettyCard v-else :data="data" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import PrettyCard from './PrettyCard.vue';

const props = defineProps<{
  data: unknown;
}>();

const isArray = computed(() => Array.isArray(props.data));
</script>
