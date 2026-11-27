<script setup lang="ts">
import { withBase } from 'vitepress'

defineProps<{
  projects: {
    title: string
    status: string
    tech: string[]
    summary: string
    link?: string
  }[]
}>()
</script>

<template>
  <div class="grid">
    <article v-for="p in projects" :key="p.title" class="card">
      <span class="status">{{ p.status }}</span>
      <h3>{{ p.title }}</h3>
      <p>{{ p.summary }}</p>
      <ul class="tags">
        <li v-for="t in p.tech" :key="t">{{ t }}</li>
      </ul>
      <a v-if="p.link" :href="withBase(p.link)" class="more">Read more →</a>
    </article>
  </div>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}
.card {
  display: flex;
  flex-direction: column;
  padding: 24px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  background: var(--vp-c-bg-soft);
  transition: border-color .2s, transform .2s;
}
.card:hover { border-color: var(--vp-c-brand-2); transform: translateY(-2px); }
.status {
  align-self: flex-start;
  font-size: .75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: .05em;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  padding: 2px 10px;
  border-radius: 999px;
}
h3 { margin: 12px 0 8px; font-size: 1.2rem; font-weight: 600; }
p { color: var(--vp-c-text-2); flex: 1; margin: 0 0 16px; line-height: 1.6; }
.tags { display: flex; flex-wrap: wrap; gap: 6px; list-style: none; padding: 0; margin: 0 0 16px; }
.tags li {
  font-size: .75rem;
  padding: 2px 8px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-2);
}
.more { font-weight: 600; color: var(--vp-c-brand-1); text-decoration: none; }
.more:hover { text-decoration: underline; }
</style>
