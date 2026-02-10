<template>
  <div class="flex flex-col" style="gap: 24px">
    <!-- Overview -->
    <div class="flex flex-col" style="gap: 12px">
      <span
        class="text-[var(--color-text-muted)]"
        style="font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em"
      >
        Request Timeline
      </span>

      <div
        class="flex flex-col bg-[var(--color-app-hover)] rounded-md"
        style="padding: 16px; gap: 16px"
      >
        <!-- Total time -->
        <div class="flex items-center justify-between">
          <span class="text-[var(--color-text-secondary)]" style="font-size: 14px">
            Total Duration
          </span>
          <span class="text-[var(--color-accent-primary)] font-semibold" style="font-size: 16px">
            {{ time }}ms
          </span>
        </div>

        <!-- Timeline bar -->
        <div class="flex flex-col" style="gap: 8px">
          <div
            class="relative bg-[var(--color-app-border)] rounded-full"
            style="height: 8px; overflow: hidden"
          >
            <!-- DNS -->
            <div
              class="absolute top-0 left-0 h-full bg-[var(--color-http-get)]"
              :style="{ width: `${(dnsTime / time) * 100}%` }"
            ></div>
            <!-- Connection -->
            <div
              class="absolute top-0 h-full bg-[var(--color-http-put)]"
              :style="{
                left: `${(dnsTime / time) * 100}%`,
                width: `${(connectionTime / time) * 100}%`,
              }"
            ></div>
            <!-- SSL -->
            <div
              class="absolute top-0 h-full bg-[var(--color-http-patch)]"
              :style="{
                left: `${((dnsTime + connectionTime) / time) * 100}%`,
                width: `${(sslTime / time) * 100}%`,
              }"
            ></div>
            <!-- Request -->
            <div
              class="absolute top-0 h-full bg-[var(--color-http-post)]"
              :style="{
                left: `${((dnsTime + connectionTime + sslTime) / time) * 100}%`,
                width: `${(requestTime / time) * 100}%`,
              }"
            ></div>
          </div>

          <!-- Legend -->
          <div class="flex flex-wrap" style="gap: 16px; font-size: 12px">
            <div class="flex items-center" style="gap: 6px">
              <div class="w-3 h-3 rounded-full bg-[var(--color-http-get)]"></div>
              <span class="text-[var(--color-text-muted)]">DNS: {{ dnsTime }}ms</span>
            </div>
            <div class="flex items-center" style="gap: 6px">
              <div class="w-3 h-3 rounded-full bg-[var(--color-http-put)]"></div>
              <span class="text-[var(--color-text-muted)]">Connection: {{ connectionTime }}ms</span>
            </div>
            <div class="flex items-center" style="gap: 6px">
              <div class="w-3 h-3 rounded-full bg-[var(--color-http-patch)]"></div>
              <span class="text-[var(--color-text-muted)]">SSL: {{ sslTime }}ms</span>
            </div>
            <div class="flex items-center" style="gap: 6px">
              <div class="w-3 h-3 rounded-full bg-[var(--color-http-post)]"></div>
              <span class="text-[var(--color-text-muted)]">Request: {{ requestTime }}ms</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Details -->
    <div class="flex flex-col" style="gap: 12px">
      <span
        class="text-[var(--color-text-muted)]"
        style="font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em"
      >
        Timing Details
      </span>

      <div class="flex flex-col" style="gap: 1px">
        <div
          v-for="phase in phases"
          :key="phase.name"
          class="flex items-center justify-between bg-[var(--color-app-hover)]"
          style="padding: 12px 16px"
        >
          <span class="text-[var(--color-text-primary)]" style="font-size: 13px">
            {{ phase.name }}
          </span>
          <span class="text-[var(--color-text-secondary)] font-mono" style="font-size: 13px">
            {{ phase.time }}ms
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  time: number;
}>();

// Générer des temps simulés pour chaque phase
const dnsTime = computed(() => Math.floor(props.time * 0.1));
const connectionTime = computed(() => Math.floor(props.time * 0.15));
const sslTime = computed(() => Math.floor(props.time * 0.2));
const requestTime = computed(
  () => props.time - dnsTime.value - connectionTime.value - sslTime.value
);

const phases = computed(() => [
  { name: 'DNS Lookup', time: dnsTime.value },
  { name: 'TCP Connection', time: connectionTime.value },
  { name: 'SSL Handshake', time: sslTime.value },
  { name: 'Request Sent', time: Math.floor(requestTime.value * 0.3) },
  { name: 'Waiting (TTFB)', time: Math.floor(requestTime.value * 0.5) },
  { name: 'Content Download', time: Math.floor(requestTime.value * 0.2) },
]);
</script>
