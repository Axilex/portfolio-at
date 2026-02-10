<template>
  <div class="flex flex-col" style="gap: 16px">
    <!-- Actions bar -->
    <div class="flex items-center justify-between">
      <span class="text-[var(--color-text-muted)]" style="font-size: 13px">
        {{ formattedSize }}
      </span>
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

    <!-- JSON Content -->
    <div class="rounded-md border border-[var(--color-app-border)] overflow-hidden">
      <pre
        class="text-[var(--color-text-primary)] bg-[var(--color-app-bg)] overflow-x-auto"
        style="
          padding: 16px;
          font-size: 13px;
          font-family: 'Consolas', 'Monaco', monospace;
          line-height: 1.7;
          margin: 0;
        "
      ><code v-html="highlightedJson"></code></pre>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

const props = defineProps<{
  data: unknown;
}>();

const copied = ref(false);

const jsonString = computed(() => {
  return JSON.stringify(props.data, null, 2);
});

const formattedSize = computed(() => {
  const bytes = new Blob([jsonString.value]).size;
  if (bytes < 1024) return `${bytes} bytes`;
  return `${(bytes / 1024).toFixed(1)} KB`;
});

// Syntax highlighting simple
const highlightedJson = computed(() => {
  let json = jsonString.value;

  // Échapper le HTML
  json = json.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  // Coloriser
  json = json.replace(
    /"([^"]+)":/g,
    '<span style="color: var(--color-http-primary);">"$1"</span>:'
  ); // Keys
  json = json.replace(/: "([^"]*)"/g, ': <span style="color: var(--color-http-get);">"$1"</span>'); // String values
  json = json.replace(/: (\d+)/g, ': <span style="color: var(--color-http-post);">$1</span>'); // Numbers
  json = json.replace(
    /: (true|false)/g,
    ': <span style="color: var(--color-http-patch);">$1</span>'
  ); // Booleans
  json = json.replace(/: (null)/g, ': <span style="color: var(--color-http-delete);">$1</span>'); // Null

  return json;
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
</script>
