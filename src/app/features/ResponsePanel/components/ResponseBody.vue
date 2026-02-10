<template>
  <div class="flex flex-col h-full">
    <!-- Actions bar -->
    <div class="flex items-center justify-between" style="padding: 0 24px 16px 24px">
      <div class="flex items-center" style="gap: 12px">
        <span class="text-[var(--color-text-muted)]" style="font-size: 13px">
          {{ formattedSize }}
        </span>

        <div class="h-4 w-px bg-[var(--color-app-border)]"></div>

        <!-- View mode toggle -->
        <div class="flex items-center bg-[var(--color-app-hover)] rounded-md overflow-hidden">
          <button
            @click="viewMode = 'pretty'"
            class="flex items-center transition-colors"
            :class="
              viewMode === 'pretty'
                ? 'bg-[var(--color-accent-primary)] text-[#1a1a1a]'
                : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
            "
            style="gap: 6px; padding: 6px 12px; font-size: 13px; font-weight: 500"
          >
            <svg
              style="width: 16px; height: 16px"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M4 6h16M4 10h16M4 14h16M4 18h16"
              />
            </svg>
            Pretty
          </button>
          <button
            @click="viewMode = 'json'"
            class="flex items-center transition-colors"
            :class="
              viewMode === 'json'
                ? 'bg-[var(--color-accent-primary)] text-[#1a1a1a]'
                : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
            "
            style="gap: 6px; padding: 6px 12px; font-size: 13px; font-weight: 500"
          >
            <svg
              style="width: 16px; height: 16px"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
              />
            </svg>
            JSON
          </button>
        </div>

        <div v-if="viewMode === 'json'" class="h-4 w-px bg-[var(--color-app-border)]"></div>

        <button
          v-if="viewMode === 'json'"
          @click="toggleExpandAll"
          class="flex items-center text-[var(--color-text-secondary)] hover:text-[var(--color-accent-primary)] transition-colors"
          style="gap: 6px; padding: 6px 12px; font-size: 13px"
        >
          <svg
            style="width: 16px; height: 16px"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2"
          >
            <path
              v-if="!allExpanded"
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M12 4v16m8-8H4"
            />
            <path v-else stroke-linecap="round" stroke-linejoin="round" d="M20 12H4" />
          </svg>
          {{ allExpanded ? 'Collapse All' : 'Expand All' }}
        </button>
      </div>

      <button
        @click="copyToClipboard"
        class="flex items-center text-[var(--color-text-secondary)] hover:text-[var(--color-accent-primary)] transition-colors"
        style="gap: 6px; padding: 6px 12px; font-size: 13px"
      >
        <svg
          style="width: 16px; height: 16px"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
          />
        </svg>
        {{ copied ? 'Copied!' : 'Copy' }}
      </button>
    </div>

    <!-- Content container with lighter background -->
    <div
      class="flex-1 overflow-y-auto rounded-lg"
      :style="{
        margin: '0 24px 24px 24px',
        padding: viewMode === 'pretty' ? '20px' : '0',
        backgroundColor: viewMode === 'pretty' ? 'var(--color-response-bg)' : 'transparent',
      }"
    >
      <!-- Pretty View -->
      <PrettyView v-if="viewMode === 'pretty'" :data="data" />

      <!-- JSON View -->
      <div v-else class="rounded-md border border-[var(--color-app-border)] overflow-hidden">
        <div class="flex bg-[var(--color-app-bg)]">
          <!-- Line numbers -->
          <div
            class="select-none text-right text-[var(--color-text-muted)] bg-[var(--color-app-sidebar)] border-r border-[var(--color-app-border)]"
            style="
              padding: 16px 12px;
              font-size: 13px;
              font-family: 'Consolas', 'Monaco', monospace;
              line-height: 1.7;
            "
          >
            <div v-for="i in lineCount" :key="i">{{ i }}</div>
          </div>

          <!-- JSON Content -->
          <div
            class="flex-1 overflow-x-auto"
            style="
              padding: 16px;
              font-size: 13px;
              font-family: 'Consolas', 'Monaco', monospace;
              line-height: 1.7;
            "
          >
            <JsonNode
              :data="data"
              :path="[]"
              :level="0"
              :expanded-paths="expandedPaths"
              @toggle="togglePath"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import JsonNode from './JsonNode.vue';
import PrettyView from './PrettyView.vue';

const props = defineProps<{
  data: unknown;
  displayMode?: 'pretty' | 'json';
}>();

const copied = ref(false);
const expandedPaths = ref<Set<string>>(new Set());
const allExpanded = ref(true);
const viewMode = ref<'pretty' | 'json'>(props.displayMode || 'pretty');

// Mettre à jour viewMode si displayMode change
watch(
  () => props.displayMode,
  (newMode) => {
    if (newMode) {
      viewMode.value = newMode;
    }
  },
  { immediate: true }
);

const jsonString = computed(() => {
  return JSON.stringify(props.data, null, 2);
});

const formattedSize = computed(() => {
  const bytes = new Blob([jsonString.value]).size;
  if (bytes < 1024) return `${bytes} bytes`;
  return `${(bytes / 1024).toFixed(1)} KB`;
});

const lineCount = computed(() => {
  return jsonString.value.split('\n').length;
});

const copyToClipboard = async () => {
  try {
    await navigator.clipboard.writeText(jsonString.value);
    copied.value = true;
    setTimeout(() => {
      copied.value = false;
    }, 2000);
  } catch (err) {
    console.error('Failed to copy:', err);
  }
};

const togglePath = (path: string[]) => {
  const pathKey = path.join('.');
  if (expandedPaths.value.has(pathKey)) {
    expandedPaths.value.delete(pathKey);
  } else {
    expandedPaths.value.add(pathKey);
  }
};

const toggleExpandAll = () => {
  if (allExpanded.value) {
    const allPaths = getAllPaths(props.data);
    allPaths.forEach((path) => expandedPaths.value.add(path));
    allExpanded.value = false;
  } else {
    expandedPaths.value.clear();
    allExpanded.value = true;
  }
};

const getAllPaths = (obj: unknown, currentPath: string[] = []): string[] => {
  const paths: string[] = [];

  if (Array.isArray(obj)) {
    if (obj.length > 0) {
      paths.push(currentPath.join('.'));
      obj.forEach((item, index) => {
        paths.push(...getAllPaths(item, [...currentPath, index.toString()]));
      });
    }
  } else if (obj !== null && typeof obj === 'object') {
    const keys = Object.keys(obj);
    if (keys.length > 0) {
      paths.push(currentPath.join('.'));
      keys.forEach((key) => {
        paths.push(...getAllPaths((obj as Record<string, unknown>)[key], [...currentPath, key]));
      });
    }
  }

  return paths;
};
</script>
