<template>
  <div
    class="rounded-lg border border-[var(--color-app-border)] overflow-hidden"
    :class="nested ? 'bg-[var(--color-app-hover)]' : 'bg-[var(--color-app-panel)]'"
  >
    <!-- Card header -->
    <div
      v-if="title"
      class="border-b border-[var(--color-app-border)]"
      style="padding: 16px 22px; background: linear-gradient(135deg, #2a2a2a 0%, #232323 100%)"
    >
      <div class="flex items-center" style="gap: 10px">
        <div
          class="w-1 h-6 rounded-full"
          style="background: linear-gradient(180deg, #3b82f6 0%, #06b6d4 100%)"
        ></div>
        <h3 class="text-[var(--color-text-primary)] font-semibold" style="font-size: 17px">
          {{ title }}
        </h3>
      </div>
    </div>

    <!-- Card content -->
    <div :style="{ padding: nested ? '18px' : '26px' }">
      <!-- Skills display spécial (si détecté) -->
      <SkillsDisplay v-if="isSkillsData" :skills-data="flattenedData" />

      <!-- Rendu normal pour les autres cas -->
      <template v-else>
        <!-- Long text fields (Description/Bio) -->
        <div
          v-if="longTextFields.length > 0"
          class="flex flex-col"
          style="gap: 18px; margin-bottom: 26px"
        >
          <div
            v-for="field in longTextFields"
            :key="field.key"
            class="flex flex-col rounded-lg overflow-hidden"
            style="
              border: 2px solid #3b82f6;
              background: linear-gradient(135deg, #3b82f610 0%, transparent 100%);
            "
          >
            <div
              class="border-b flex items-center"
              style="
                padding: 14px 20px;
                gap: 10px;
                background: linear-gradient(135deg, #3b82f620 0%, #06b6d420 100%);
                border-color: #3b82f630;
              "
            >
              <svg
                style="width: 20px; height: 20px; flex-shrink: 0; color: #3b82f6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="2"
              >
                <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h7" />
              </svg>
              <span
                class="font-semibold uppercase tracking-wide"
                style="font-size: 15px; letter-spacing: 0.05em; color: #3b82f6"
              >
                {{ formatKey(field.key) }}
              </span>
            </div>
            <div style="padding: 20px">
              <p
                class="text-[var(--color-text-primary)] leading-relaxed"
                style="font-size: 16px; line-height: 1.8"
                v-html="highlightKeywords(field.value)"
              ></p>
            </div>
          </div>
        </div>

        <!-- Main fields grid -->
        <div
          v-if="mainFields.length > 0"
          class="grid gap-6"
          :style="{
            gridTemplateColumns: nested ? '1fr' : 'repeat(auto-fit, minmax(280px, 1fr))',
            marginBottom: hasCollapsibleSections ? '26px' : '0',
          }"
        >
          <div v-for="field in mainFields" :key="field.key" class="flex flex-col" style="gap: 10px">
            <div class="flex items-center" style="gap: 8px">
              <svg
                style="width: 15px; height: 15px; flex-shrink: 0; color: #06b6d4"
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
                style="font-size: 15px; letter-spacing: 0.02em"
              >
                {{ formatKey(field.key) }}
              </span>
            </div>

            <div v-if="isObject(field.value)" class="mt-1">
              <PrettyCard :data="field.value" :nested="true" />
            </div>

            <div
              v-else-if="isArray(field.value)"
              class="flex flex-col"
              style="gap: 10px; margin-top: 4px"
            >
              <template v-if="isPrimitiveArray(field.value)">
                <div class="flex flex-wrap" style="gap: 8px">
                  <span
                    v-for="(item, idx) in field.value"
                    :key="idx"
                    class="rounded-md text-[var(--color-text-primary)] font-medium transition-all hover:scale-105"
                    style="
                      font-size: 16px;
                      padding: 7px 14px;
                      background: linear-gradient(135deg, #2a2a2a 0%, #232323 100%);
                      border: 1px solid #3b82f6;
                    "
                  >
                    {{ item }}
                  </span>
                </div>
              </template>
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

            <div v-else class="mt-1">
              <ValueDisplay :value="field.value" />
            </div>
          </div>
        </div>

        <!-- Collapsible sections -->
        <CollapsibleSection
          v-for="section in collapsibleSections"
          :key="section.key"
          :title="formatKey(section.key)"
          :items="section.value"
          :section-type="section.type"
        />
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import ValueDisplay from './ValueDisplay.vue';
import CollapsibleSection from './CollapsibleSection.vue';
import SkillsDisplay from './SkillsDisplay.vue';
import { COLLAPSIBLE_KEYS, KEYWORDS, LONG_TEXT_KEYS } from '@/shared/constants';

const props = withDefaults(
  defineProps<{
    data: any;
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

// Détecter si c'est une structure de skills (backend, frontend, databases, etc.)
const isSkillsData = computed(() => {
  if (typeof flattenedData.value !== 'object' || flattenedData.value === null) return false;

  const entries = Object.entries(flattenedData.value);
  if (entries.length === 0) return false;

  // Vérifier si TOUTES les propriétés sont des arrays de skills
  return entries.every(([key, value]) => {
    if (!Array.isArray(value)) return false;
    if (value.length === 0) return true; // Array vide ok

    // Vérifier si c'est un array d'objets avec les propriétés d'un skill
    return value.every(
      (item) =>
        typeof item === 'object' &&
        item !== null &&
        'name' in item &&
        'level' in item &&
        'years' in item
    );
  });
});

const longTextFields = computed(() => {
  if (isSkillsData.value) return [];

  const fields: Array<{ key: string; value: any }> = [];

  Object.entries(flattenedData.value).forEach(([key, value]) => {
    if (typeof value === 'string') {
      const keyLower = key.toLowerCase();
      const isLongTextKey = LONG_TEXT_KEYS.some((longKey) => keyLower.includes(longKey));

      if (isLongTextKey || value.length > 150) {
        fields.push({ key, value });
      }
    }
  });

  return fields;
});

const collapsibleSections = computed(() => {
  if (isSkillsData.value) return [];

  const sections: Array<{ key: string; value: any; type: string }> = [];

  Object.entries(flattenedData.value).forEach(([key, value]) => {
    if (COLLAPSIBLE_KEYS.includes(key) && Array.isArray(value)) {
      let type = 'list';
      if (key === 'technologies' || key === 'methodology') type = 'badges';
      if (key === 'achievements') type = 'achievements';

      sections.push({ key, value, type });
    }
  });

  return sections;
});

const mainFields = computed(() => {
  if (isSkillsData.value) return [];

  const fields: Array<{ key: string; value: any }> = [];
  const longKeys = new Set(longTextFields.value.map((f) => f.key));
  const collapsibleKeys = new Set(collapsibleSections.value.map((s) => s.key));

  Object.entries(flattenedData.value).forEach(([key, value]) => {
    if (!longKeys.has(key) && !collapsibleKeys.has(key)) {
      fields.push({ key, value });
    }
  });

  return fields;
});

const hasCollapsibleSections = computed(() => collapsibleSections.value.length > 0);

const isObject = (value: any) => {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
};

const isArray = (value: any) => {
  return Array.isArray(value);
};

const isPrimitiveArray = (arr: any[]) => {
  return arr.every((item) => typeof item !== 'object' || item === null);
};

const formatKey = (key: string) => {
  return key
    .replace(/([A-Z])/g, ' $1')
    .replace(/_/g, ' ')
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase());
};

const highlightKeywords = (text: string) => {
  let highlighted = text;
  KEYWORDS.forEach((keyword) => {
    const regex = new RegExp(`\\b(${keyword})\\b`, 'gi');
    highlighted = highlighted.replace(regex, '<span class="tech-keyword">$1</span>');
  });
  return highlighted;
};
</script>

<style scoped>
:deep(.tech-keyword) {
  background: linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  font-weight: 600;
}
</style>
