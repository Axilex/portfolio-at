<template>
  <!-- String -->
  <div
    v-if="isString && !isUrl && !isEmail"
    class="rounded-md text-[var(--color-text-primary)] bg-[var(--color-app-bg)] border border-[var(--color-app-border)]"
    style="padding: 11px 15px; font-size: 15px; line-height: 1.5"
  >
    {{ value }}
  </div>

  <!-- Number -->
  <div
    v-else-if="isNumber"
    class="flex items-center rounded-md border"
    style="
      padding: 11px 15px;
      gap: 10px;
      background: linear-gradient(135deg, #f59e0b15 0%, transparent 100%);
      border-color: #f59e0b50;
    "
  >
    <svg
      style="width: 18px; height: 18px; color: #f59e0b"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      stroke-width="2"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14"
      />
    </svg>
    <span class="font-semibold" style="font-size: 17px; color: #f59e0b">
      {{ formattedValue }}
    </span>
  </div>

  <!-- Boolean True -->
  <div
    v-else-if="isBoolean && value"
    class="flex items-center rounded-md border"
    style="
      padding: 11px 15px;
      gap: 10px;
      background: linear-gradient(135deg, #10b98115 0%, transparent 100%);
      border-color: #10b98150;
    "
  >
    <svg
      style="width: 20px; height: 20px; color: #10b981"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      stroke-width="2.5"
    >
      <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
    </svg>
    <span class="font-semibold" style="font-size: 15px; color: #10b981"> Yes </span>
  </div>

  <!-- Boolean False -->
  <div
    v-else-if="isBoolean && !value"
    class="flex items-center rounded-md border"
    style="
      padding: 11px 15px;
      gap: 10px;
      background: linear-gradient(135deg, #ef444415 0%, transparent 100%);
      border-color: #ef444450;
    "
  >
    <svg
      style="width: 20px; height: 20px; color: #ef4444"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      stroke-width="2.5"
    >
      <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
    <span class="font-semibold" style="font-size: 15px; color: #ef4444"> No </span>
  </div>

  <!-- Null -->
  <div
    v-else-if="isNull"
    class="flex items-center rounded-md bg-[var(--color-app-bg)] border border-[var(--color-app-border)]"
    style="padding: 11px 15px; gap: 10px"
  >
    <svg
      style="width: 18px; height: 18px; color: var(--color-text-muted)"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      stroke-width="2"
    >
      <path stroke-linecap="round" stroke-linejoin="round" d="M20 12H4" />
    </svg>
    <span class="text-[var(--color-text-muted)] italic" style="font-size: 15px"> N/A </span>
  </div>

  <!-- URL (clickable avec label intelligent) -->
  <a
    v-else-if="isUrl"
    :href="value"
    target="_blank"
    rel="noopener noreferrer"
    class="flex items-center rounded-md border hover:bg-[var(--color-app-hover)] transition-all group"
    style="
      padding: 11px 15px;
      gap: 10px;
      background: linear-gradient(135deg, #3b82f615 0%, #06b6d415 100%);
      border-color: #3b82f650;
    "
  >
    <component :is="urlIcon" style="width: 20px; height: 20px; color: #3b82f6" />
    <span class="font-medium group-hover:underline" style="font-size: 15px; color: #3b82f6">
      {{ urlLabel }}
    </span>
    <svg
      style="width: 16px; height: 16px; color: #06b6d4; opacity: 0.7; margin-left: auto"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      stroke-width="2"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
      />
    </svg>
  </a>

  <!-- Email (clickable) -->
  <a
    v-else-if="isEmail"
    :href="`mailto:${value}`"
    class="flex items-center rounded-md border hover:bg-[var(--color-app-hover)] transition-all group"
    style="
      padding: 11px 15px;
      gap: 10px;
      background: linear-gradient(135deg, #3b82f615 0%, #06b6d415 100%);
      border-color: #3b82f650;
    "
  >
    <svg
      style="width: 20px; height: 20px; color: #3b82f6"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      stroke-width="2"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
      />
    </svg>
    <span class="font-medium group-hover:underline" style="font-size: 15px; color: #3b82f6">
      {{ value }}
    </span>
  </a>

  <!-- Default -->
  <div
    v-else
    class="rounded-md text-[var(--color-text-primary)] bg-[var(--color-app-bg)] border border-[var(--color-app-border)]"
    style="padding: 11px 15px; font-size: 15px"
  >
    {{ value }}
  </div>
</template>

<script setup lang="ts">
import { computed, h } from 'vue';

const props = defineProps<{
  value: any;
}>();

const isString = computed(() => typeof props.value === 'string');
const isNumber = computed(() => typeof props.value === 'number');
const isBoolean = computed(() => typeof props.value === 'boolean');
const isNull = computed(() => props.value === null);

const isUrl = computed(() => {
  if (typeof props.value !== 'string') return false;
  try {
    const url = new URL(props.value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
});

const isEmail = computed(() => {
  if (typeof props.value !== 'string') return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(props.value);
});

const urlLabel = computed(() => {
  if (!isUrl.value) return '';

  try {
    const url = new URL(props.value);
    const hostname = url.hostname.toLowerCase();

    if (hostname.includes('linkedin.com')) return 'LinkedIn';
    if (hostname.includes('github.com')) return 'GitHub';
    if (hostname.includes('gitlab.com')) return 'GitLab';
    if (hostname.includes('twitter.com') || hostname.includes('x.com')) return 'Twitter/X';
    if (hostname.includes('facebook.com')) return 'Facebook';
    if (hostname.includes('instagram.com')) return 'Instagram';
    if (hostname.includes('youtube.com')) return 'YouTube';
    if (hostname.includes('stackoverflow.com')) return 'Stack Overflow';
    if (hostname.includes('medium.com')) return 'Medium';
    if (hostname.includes('dev.to')) return 'DEV Community';
    if (hostname.includes('codepen.io')) return 'CodePen';
    if (hostname.includes('dribbble.com')) return 'Dribbble';
    if (hostname.includes('behance.net')) return 'Behance';

    const parts = hostname.split('.');
    if (parts.length >= 2) {
      const domain = parts[parts.length - 2];
      return domain.charAt(0).toUpperCase() + domain.slice(1);
    }

    return 'Visiter le site';
  } catch {
    return 'Lien externe';
  }
});

const urlIcon = computed(() => {
  if (!isUrl.value) return null;

  const label = urlLabel.value.toLowerCase();

  if (label === 'github') {
    return h(
      'svg',
      {
        fill: 'currentColor',
        viewBox: '0 0 24 24',
        style: { width: '18px', height: '18px' },
      },
      [
        h('path', {
          d: 'M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z',
        }),
      ]
    );
  }

  if (label === 'linkedin') {
    return h(
      'svg',
      {
        fill: 'currentColor',
        viewBox: '0 0 24 24',
        style: { width: '18px', height: '18px' },
      },
      [
        h('path', {
          d: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
        }),
      ]
    );
  }

  return h(
    'svg',
    {
      fill: 'none',
      viewBox: '0 0 24 24',
      stroke: 'currentColor',
      'stroke-width': '2',
      style: { width: '18px', height: '18px' },
    },
    [
      h('path', {
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        d: 'M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1',
      }),
    ]
  );
});

const formattedValue = computed(() => {
  if (typeof props.value === 'number') {
    return new Intl.NumberFormat('fr-FR').format(props.value);
  }
  return props.value;
});
</script>
