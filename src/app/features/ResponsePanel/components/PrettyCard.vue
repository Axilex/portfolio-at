<template>
  <div
    class="rounded-lg border border-[var(--color-app-border)] overflow-hidden"
    :class="nested ? 'bg-[var(--color-app-hover)]' : 'bg-[var(--color-app-panel)]'"
  >
    <!-- Card header -->
    <div
      v-if="title"
      class="border-b border-[var(--color-app-border)]"
      style="
        padding: 14px 20px;
        background: linear-gradient(135deg, var(--color-app-hover) 0%, var(--color-app-panel) 100%);
      "
    >
      <div class="flex items-center" style="gap: 10px">
        <div
          class="w-1 h-5 rounded-full"
          style="
            background: linear-gradient(
              180deg,
              var(--color-accent-primary) 0%,
              var(--color-http-put) 100%
            );
          "
        ></div>
        <h3 class="text-[var(--color-text-primary)] font-semibold" style="font-size: 15px">
          {{ title }}
        </h3>
      </div>
    </div>

    <!-- Card content -->
    <div :style="{ padding: nested ? '16px' : '24px' }">
      <!-- Long text fields en premier -->
      <div
        v-if="longTextFields.length > 0"
        class="flex flex-col"
        style="gap: 16px; margin-bottom: 24px"
      >
        <div
          v-for="field in longTextFields"
          :key="field.key"
          class="flex flex-col rounded-lg border-2 border-[var(--color-accent-primary)] bg-[var(--color-app-bg)]"
          style="gap: 12px; padding: 18px"
        >
          <!-- Label -->
          <div class="flex items-center" style="gap: 8px">
            <svg
              class="text-[var(--color-accent-primary)]"
              style="width: 18px; height: 18px; flex-shrink: 0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h7" />
            </svg>
            <span
              class="text-[var(--color-accent-primary)] font-semibold uppercase tracking-wide"
              style="font-size: 11px; letter-spacing: 0.05em"
            >
              {{ formatKey(field.key) }}
            </span>
          </div>

          <!-- Texte -->
          <p
            class="text-[var(--color-text-primary)] leading-relaxed"
            style="font-size: 14px; line-height: 1.8"
          >
            {{ field.value }}
          </p>
        </div>
      </div>
      <!-- Autres champs (grid layout) -->
      <div
        v-if="regularFields.length > 0"
        class="grid gap-5"
        :style="{ gridTemplateColumns: nested ? '1fr' : 'repeat(auto-fit, minmax(280px, 1fr))' }"
      >
        <div v-for="field in regularFields" :key="field.key" class="flex flex-col" style="gap: 8px">
          <!-- Label avec icon -->
          <div class="flex items-center" style="gap: 8px">
            <svg
              class="text-[var(--color-accent-primary)]"
              style="width: 14px; height: 14px; flex-shrink: 0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            <span
              class="text-[var(--color-text-secondary)] font-medium"
              style="font-size: 12px; letter-spacing: 0.02em"
            >
              {{ formatKey(field.key) }}
            </span>
          </div>

          <!-- Value Container -->
          <!-- Nested Object -->
          <div v-if="isObject(field.value)" class="mt-1">
            <PrettyCard :data="field.value" :nested="true" />
          </div>

          <!-- Array -->
          <div
            v-else-if="isArray(field.value)"
            class="flex flex-col"
            style="gap: 10px; margin-top: 4px"
          >
            <!-- Primitive array (badges) -->
            <template v-if="isPrimitiveArray(field.value)">
              <div class="flex flex-wrap" style="gap: 8px">
                <span
                  v-for="(item, idx) in field.value"
                  :key="idx"
                  class="rounded-md text-[var(--color-text-primary)] font-medium"
                  style="
                    font-size: 13px;
                    padding: 6px 12px;
                    background: linear-gradient(
                      135deg,
                      var(--color-app-hover) 0%,
                      var(--color-app-bg) 100%
                    );
                    border: 1px solid var(--color-app-border);
                  "
                >
                  {{ item }}
                </span>
              </div>
            </template>
            <!-- Object array (nested cards) -->
            <template v-else>
              <PrettyCard
                v-for="(item, idx) in field.value"
                :key="idx"
                :data="item"
                :title="`${formatKey(field.key)} ${idx + 1}`"
                :nested="true"
              />
            </template>
          </div>

          <!-- Primitive value -->
          <div v-else class="mt-1">
            <ValueDisplay :value="field.value" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import ValueDisplay from './ValueDisplay.vue';
import LONG_TEXT_KEYS from '@shared/constants/index';

const props = withDefaults(
  defineProps<{
    data: unknown;
    title?: string;
    nested?: boolean;
  }>(),
  {
    nested: false,
  }
);

const flattenedData = computed(() => {
  if (typeof props.data !== 'object' || props.data === null) {
    return { value: props.data };
  }
  return props.data;
});

// Séparer les champs longs des champs réguliers
const longTextFields = computed(() => {
  const fields: Array<{ key: string; value: unknown }> = [];

  Object.entries(flattenedData.value).forEach(([key, value]) => {
    // Vérifie si c'est une string
    if (typeof value === 'string') {
      const keyLower = key.toLowerCase();
      const isLongTextKey = LONG_TEXT_KEYS.some((longKey) => keyLower.includes(longKey));

      // Soit c'est une clé connue, soit c'est un texte de plus de 150 caractères
      if (isLongTextKey || value.length > 150) {
        fields.push({ key, value });
      }
    }
  });

  return fields;
});

const regularFields = computed(() => {
  const fields: Array<{ key: string; value: unknown }> = [];
  const longKeys = new Set(longTextFields.value.map((f) => f.key));

  Object.entries(flattenedData.value).forEach(([key, value]) => {
    if (!longKeys.has(key)) {
      fields.push({ key, value });
    }
  });

  return fields;
});

const isObject = (value: unknown) => {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
};

const isArray = (value: unknown) => {
  return Array.isArray(value);
};

const isPrimitiveArray = (arr: unknown[]) => {
  return arr.every((item) => typeof item !== 'object' || item === null);
};

const formatKey = (key: string) => {
  return key
    .replace(/([A-Z])/g, ' $1')
    .replace(/_/g, ' ')
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase());
};
</script>
