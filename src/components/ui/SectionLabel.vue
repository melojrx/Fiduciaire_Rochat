<template>
  <div class="flex items-center gap-4 mb-4" data-reveal>
    <div class="h-[1px] w-8 bg-accent"></div>
    <span class="section-label group-hover:tracking-widest transition-all duration-700">
      <slot></slot>
    </span>
  </div>
</template>

<script setup lang="ts">
// Renders the micro-typography section label (e.g. "01 — SERVICES")
</script>

<style scoped>
.section-label {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-accent);
}
</style>
