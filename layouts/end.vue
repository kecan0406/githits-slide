<script setup lang="ts">
/**
 * 마지막 장. 워드마크, 인사(# 감사합니다), 연락처나 명령어. 표지와 같은 구체가 걸칩니다.
 */
defineProps<{
  eyebrow?: string
}>()
</script>

<template>
  <div class="slidev-layout gh-end">
    <GhSphere class="gh-backdrop-sphere" :seed="3" :rotate="[26, 14, -12]" />
    <GhWordmark class="gh-end__wordmark" />
    <div class="gh-end__body gh-layout-body">
      <p v-if="eyebrow" class="gh-eyebrow">
        {{ eyebrow }}
      </p>
      <slot />
    </div>
  </div>
</template>

<style>
.gh-end {
  display: flex;
  flex-direction: column;
}

.gh-end__wordmark {
  position: relative;
}

.gh-end__body {
  max-width: 70%;
  margin: auto 0;
}

.gh-end h1 {
  margin: 12px 0 0;
  font-size: var(--gh-text-hero);
  line-height: 1.16;
  letter-spacing: -0.02em;
}

.gh-end__body > p:not(.gh-eyebrow) {
  font-size: var(--gh-text-lead);
  color: var(--gh-muted);
}
</style>
