<script setup lang="ts">
defineProps<{ stats: { label: string; value: string }[] }>()
</script>

<template>
  <div class="stats">
    <div v-for="s in stats" :key="s.label" class="stat">
      <div class="value">{{ s.value }}</div>
      <div class="label">{{ s.label }}</div>
    </div>
  </div>
</template>

<style scoped>
.stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
  gap: 12px;
  margin: 24px 0;
}
.stat {
  padding: 16px;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  text-align: center;
}
.value { font-size: 1.6rem; font-weight: 700; color: var(--vp-c-brand-1); line-height: 1.2; }
.label { font-size: .8rem; color: var(--vp-c-text-2); margin-top: 4px; }
</style>
