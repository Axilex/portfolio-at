<template>
  <div class="flex flex-col" style="gap: 18px">
    <div
      v-for="(skills, category) in skillsData"
      :key="category"
      class="rounded-lg border border-[var(--color-app-border)] bg-[var(--color-app-bg)] overflow-hidden"
    >
      <!-- Header de catégorie -->
      <button
        @click="toggleCategory(category)"
        class="w-full flex items-center justify-between transition-colors hover:bg-[var(--color-app-hover)]"
        style="padding: 16px 20px; gap: 12px"
      >
        <div class="flex items-center" style="gap: 12px">
          <component
            :is="getCategoryIcon(category)"
            style="width: 20px; height: 20px; color: #3b82f6"
          />
          <span class="text-[var(--color-text-primary)] font-semibold" style="font-size: 15px">
            {{ formatKey(category) }}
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
            {{ skills.length }}
          </span>
        </div>

        <svg
          class="text-[var(--color-text-secondary)] transition-transform"
          :style="{
            transform: expandedCategories.has(category) ? 'rotate(180deg)' : 'rotate(0deg)',
          }"
          style="width: 22px; height: 22px"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
        >
          <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      <!-- Content des skills -->
      <div
        v-show="expandedCategories.has(category)"
        class="border-t border-[var(--color-app-border)]"
        style="padding: 20px"
      >
        <div
          class="grid gap-4"
          style="grid-template-columns: repeat(auto-fill, minmax(280px, 1fr))"
        >
          <div
            v-for="skill in skills"
            :key="skill.name"
            class="rounded-lg border transition-all hover:border-[#3b82f6]"
            style="
              padding: 16px;
              background: linear-gradient(135deg, #3b82f610 0%, transparent 100%);
              border-color: var(--color-app-border);
            "
          >
            <!-- Nom et niveau -->
            <div class="flex items-center justify-between" style="margin-bottom: 12px">
              <span class="text-[var(--color-text-primary)] font-semibold" style="font-size: 15px">
                {{ skill.name }}
              </span>
              <span
                class="font-medium rounded-full"
                :style="{
                  fontSize: '12px',
                  padding: '4px 10px',
                  background: getLevelColor(skill.level).bg,
                  color: getLevelColor(skill.level).text,
                }"
              >
                {{ formatLevel(skill.level) }}
              </span>
            </div>

            <!-- Barre de progression -->
            <div
              class="rounded-full overflow-hidden"
              style="height: 6px; background: var(--color-app-hover); margin-bottom: 10px"
            >
              <div
                class="h-full transition-all"
                :style="{
                  width: getLevelPercentage(skill.level) + '%',
                  background: `linear-gradient(90deg, ${getLevelColor(skill.level).gradient})`,
                }"
              ></div>
            </div>

            <!-- Détails -->
            <div class="flex items-center justify-between">
              <div class="flex items-center" style="gap: 6px">
                <svg
                  style="width: 14px; height: 14px; color: var(--color-text-muted)"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span class="text-[var(--color-text-muted)]" style="font-size: 13px">
                  {{ skill.years }} {{ skill.years > 1 ? 'ans' : 'an' }}
                </span>
              </div>
              <span
                v-if="skill.category"
                class="text-[var(--color-text-muted)]"
                style="
                  font-size: 12px;
                  padding: 3px 8px;
                  background: var(--color-app-hover);
                  border-radius: 8px;
                "
              >
                {{ skill.category }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { skillColors } from '@/shared/constants';
import { ref, h } from 'vue';

const props = defineProps<{
  skillsData: Record<string, any[]>;
}>();

const expandedCategories = ref<Set<string>>(new Set());

const toggleCategory = (category: string) => {
  if (expandedCategories.value.has(category)) {
    expandedCategories.value.delete(category);
  } else {
    expandedCategories.value.add(category);
  }
};

const formatKey = (key: string) => {
  return key
    .replace(/([A-Z])/g, ' $1')
    .replace(/_/g, ' ')
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase());
};

const formatLevel = (level: string) => {
  const levels: Record<string, string> = {
    beginner: 'Débutant',
    intermediate: 'Intermédiaire',
    advanced: 'Avancé',
    expert: 'Expert',
  };
  return levels[level] || level;
};

const getLevelPercentage = (level: string) => {
  const percentages: Record<string, number> = {
    beginner: 25,
    intermediate: 50,
    advanced: 75,
    expert: 100,
  };
  return percentages[level] || 50;
};

const getLevelColor = (level: string) => {
  return skillColors[level] || skillColors['intermediate'];
};

const getCategoryIcon = (category: string) => {
  const cat = category.toLowerCase();

  if (cat.includes('backend')) {
    return h(
      'svg',
      { fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor', 'stroke-width': '2' },
      [
        h('path', {
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          d: 'M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01',
        }),
      ]
    );
  }

  if (cat.includes('frontend')) {
    return h(
      'svg',
      { fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor', 'stroke-width': '2' },
      [
        h('path', {
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          d: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
        }),
      ]
    );
  }

  if (cat.includes('database')) {
    return h(
      'svg',
      { fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor', 'stroke-width': '2' },
      [
        h('path', {
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          d: 'M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4',
        }),
      ]
    );
  }

  if (cat.includes('devops')) {
    return h(
      'svg',
      { fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor', 'stroke-width': '2' },
      [
        h('path', {
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          d: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z',
        }),
        h('path', {
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          d: 'M15 12a3 3 0 11-6 0 3 3 0 016 0z',
        }),
      ]
    );
  }

  if (cat.includes('messaging')) {
    return h(
      'svg',
      { fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor', 'stroke-width': '2' },
      [
        h('path', {
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          d: 'M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z',
        }),
      ]
    );
  }

  if (cat.includes('architecture')) {
    return h(
      'svg',
      { fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor', 'stroke-width': '2' },
      [
        h('path', {
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          d: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10',
        }),
      ]
    );
  }

  if (cat.includes('methodology')) {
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
        d: 'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z',
      }),
    ]
  );
};
</script>
