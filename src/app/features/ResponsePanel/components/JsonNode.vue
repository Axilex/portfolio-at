<template>
  <div>
    <!-- Object -->
    <template v-if="isObject">
      <div class="flex items-center" style="gap: 6px">
        <button
          v-if="hasChildren"
          @click="toggle"
          class="text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors flex items-center justify-center"
          style="width: 16px; height: 16px"
        >
          <svg
            style="width: 12px; height: 12px"
            :style="{
              transform: isExpanded ? 'rotate(90deg)' : 'rotate(0deg)',
              transition: 'transform 0.15s',
            }"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fill-rule="evenodd"
              d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
              clip-rule="evenodd"
            />
          </svg>
        </button>
        <span v-else style="width: 16px"></span>

        <span v-if="showKey" class="text-[var(--color-json-key)]"> "{{ currentKey }}" </span>
        <span v-if="showKey" class="text-[var(--color-text-muted)]">:</span>

        <span class="text-[var(--color-text-muted)]">{{ isArray ? '[' : '{' }}</span>
        <span v-if="!isExpanded && hasChildren" class="text-[var(--color-text-muted)] italic">
          {{ itemCount }}
        </span>
        <span v-if="!isExpanded" class="text-[var(--color-text-muted)]">{{
          isArray ? ']' : '}'
        }}</span>
      </div>

      <div v-if="isExpanded" :style="{ marginLeft: `${indent}px` }">
        <template v-if="isArray">
          <JsonNode
            v-for="(item, index) in data as JsonValue[]"
            :key="index"
            :data="item"
            :path="[...path, index.toString()]"
            :level="level + 1"
            :current-key="index.toString()"
            :show-key="false"
            :expanded-paths="expandedPaths"
            @toggle="$emit('toggle', $event)"
          />
        </template>
        <template v-else>
          <JsonNode
            v-for="(value, key) in data as JsonObject"
            :key="key"
            :data="value"
            :path="[...path, key]"
            :level="level + 1"
            :current-key="key"
            :show-key="true"
            :expanded-paths="expandedPaths"
            @toggle="$emit('toggle', $event)"
          />
        </template>
      </div>

      <div v-if="isExpanded" class="flex items-center" style="gap: 6px">
        <span style="width: 16px"></span>
        <span class="text-[var(--color-text-muted)]">{{ isArray ? ']' : '}' }}</span>
      </div>
    </template>

    <!-- Primitive value -->
    <template v-else>
      <div class="flex items-center" style="gap: 6px">
        <span style="width: 16px"></span>
        <span v-if="showKey" class="text-[var(--color-json-key)]"> "{{ currentKey }}" </span>
        <span v-if="showKey" class="text-[var(--color-text-muted)]">:</span>
        <span :class="valueClass">{{ formattedValue }}</span>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { JsonObject, JsonValue } from '@/shared/types';

const props = defineProps<{
  data: JsonValue;
  path: string[];
  level: number;
  currentKey?: string;
  showKey?: boolean;
  expandedPaths: Set<string>;
}>();

const emit = defineEmits<{
  toggle: [path: string[]];
}>();

const indent = 24;

const pathKey = computed(() => props.path.join('.'));

const isExpanded = computed(() => {
  return !props.expandedPaths.has(pathKey.value);
});

const isObject = computed(() => {
  return props.data !== null && typeof props.data === 'object';
});

const isArray = computed(() => {
  return Array.isArray(props.data);
});

const hasChildren = computed(() => {
  if (isArray.value) {
    return (props.data as JsonValue[]).length > 0;
  }
  if (isObject.value && !isArray.value) {
    return Object.keys(props.data as JsonObject).length > 0;
  }
  return false;
});

const itemCount = computed(() => {
  if (isArray.value) {
    const length = (props.data as JsonValue[]).length;
    return `${length} item${length !== 1 ? 's' : ''}`;
  }
  if (isObject.value && !isArray.value) {
    const length = Object.keys(props.data as JsonObject).length;
    return `${length} key${length !== 1 ? 's' : ''}`;
  }
  return '';
});

const formattedValue = computed(() => {
  if (typeof props.data === 'string') {
    return `"${props.data}"`;
  }
  if (props.data === null) {
    return 'null';
  }
  return String(props.data);
});

const valueClass = computed(() => {
  if (typeof props.data === 'string') {
    return 'text-[var(--color-json-string)]';
  }
  if (typeof props.data === 'number') {
    return 'text-[var(--color-json-number)]';
  }
  if (typeof props.data === 'boolean') {
    return 'text-[var(--color-json-boolean)]';
  }
  if (props.data === null) {
    return 'text-[var(--color-json-null)]';
  }
  return 'text-[var(--color-text-primary)]';
});

const toggle = () => {
  emit('toggle', props.path);
};
</script>
