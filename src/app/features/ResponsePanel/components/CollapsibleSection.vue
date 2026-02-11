<template>
  <div
    class="rounded-lg border border-[var(--color-app-border)] bg-[var(--color-app-bg)] overflow-hidden"
    style="margin-top: 18px"
  >
    <!-- Header cliquable -->
    <button
      @click="isExpanded = !isExpanded"
      class="w-full flex items-center justify-between transition-colors hover:bg-[var(--color-app-hover)]"
      style="padding: 16px 20px; gap: 12px"
    >
      <div class="flex items-center" style="gap: 12px">
        <component :is="sectionIcon" style="width: 20px; height: 20px; color: #3b82f6" />
        <span class="text-[var(--color-text-primary)] font-semibold" style="font-size: 15px">
          {{ title }}
        </span>
        <span
          class="text-[var(--color-text-muted)]"
          style="
            font-size: 13px;
            padding: 3px 10px;
            background: var(--color-app-hover);
            border-radius: 12px;
          "
        >
          {{ items.length }}
        </span>
      </div>

      <!-- Chevron -->
      <svg
        class="text-[var(--color-text-secondary)] transition-transform"
        :style="{ transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)' }"
        style="width: 22px; height: 22px"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        stroke-width="2"
      >
        <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
      </svg>
    </button>

    <!-- Content -->
    <div
      v-show="isExpanded"
      class="border-t border-[var(--color-app-border)]"
      style="padding: 20px"
    >
      <!-- Badges (pour technologies, methodology) -->
      <div v-if="sectionType === 'badges'" class="flex flex-wrap" style="gap: 10px">
        <span
          v-for="(item, idx) in items"
          :key="idx"
          class="rounded-md text-[var(--color-text-primary)] font-medium transition-all hover:scale-105 hover:shadow-lg"
          style="
            font-size: 16px;
            padding: 8px 16px;
            background: linear-gradient(135deg, #3b82f620 0%, #06b6d420 100%);
            border: 1px solid #3b82f6;
          "
        >
          {{ item }}
        </span>
      </div>

      <!-- Achievements (avec icônes) -->
      <div v-else-if="sectionType === 'achievements'" class="flex flex-col" style="gap: 14px">
        <div
          v-for="(item, idx) in items"
          :key="idx"
          class="flex items-start rounded-md border transition-all hover:border-[#10b981]"
          style="
            gap: 14px;
            padding: 14px;
            background: linear-gradient(135deg, #10b98110 0%, transparent 100%);
            border-color: #10b98130;
          "
        >
          <svg
            class="flex-shrink-0"
            style="width: 22px; height: 22px; margin-top: 2px; color: #10b981"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2.5"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <span
            class="text-[var(--color-text-primary)] leading-relaxed"
            style="font-size: 16px; line-height: 1.7"
            v-html="highlightKeywords(item)"
          ></span>
        </div>
      </div>

      <!-- List normale (pour responsibilities, etc.) -->
      <div v-else class="flex flex-col" style="gap: 12px">
        <div v-for="(item, idx) in items" :key="idx" class="flex items-start" style="gap: 12px">
          <div
            class="w-2 h-2 rounded-full flex-shrink-0"
            style="margin-top: 8px; background: linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)"
          ></div>
          <span
            class="text-[var(--color-text-primary)] leading-relaxed"
            style="font-size: 16px; line-height: 1"
            v-html="highlightKeywords(item)"
          ></span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, h } from 'vue';

const props = defineProps<{
  title: string;
  items: any[];
  sectionType: string;
}>();

const isExpanded = ref(false);

const KEYWORDS = [
  'NestJS',
  'TypeScript',
  'PostgreSQL',
  'Kafka',
  'Docker',
  'Kubernetes',
  'Vue.js',
  'Microservices',
  'REST API',
  'CI/CD',
  'GitHub Actions',
  'DataDog',
  'Vault',
  'TypeORM',
  'Oracle',
  'ISO',
  'EN 16931',
  'Factur-X',
  'Peppol',
  'C4',
  'SCRUM',
  'TDD',
  'K8s',
  'OpenAPI',
  'Swagger',
  'Conduktor',
  'GCS',
];

const highlightKeywords = (text: string) => {
  let highlighted = text;
  KEYWORDS.forEach((keyword) => {
    const regex = new RegExp(`\\b(${keyword})\\b`, 'gi');
    highlighted = highlighted.replace(regex, '<span class="tech-keyword">$1</span>');
  });
  return highlighted;
};

const sectionIcon = computed(() => {
  const title = props.title.toLowerCase();

  if (title.includes('technolog') || title.includes('devops')) {
    return h(
      'svg',
      { fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor', 'stroke-width': '2' },
      [
        h('path', {
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          d: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4',
        }),
      ]
    );
  }

  if (title.includes('responsib')) {
    return h(
      'svg',
      { fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor', 'stroke-width': '2' },
      [
        h('path', {
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          d: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4',
        }),
      ]
    );
  }

  if (title.includes('achieve')) {
    return h(
      'svg',
      { fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor', 'stroke-width': '2' },
      [
        h('path', {
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          d: 'M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z',
        }),
      ]
    );
  }

  if (title.includes('method')) {
    return h(
      'svg',
      { fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor', 'stroke-width': '2' },
      [
        h('path', {
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          d: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z',
        }),
      ]
    );
  }

  return h(
    'svg',
    { fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor', 'stroke-width': '2' },
    [
      h('path', {
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        d: 'M4 6h16M4 12h16M4 18h16',
      }),
    ]
  );
});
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
