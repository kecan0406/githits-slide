<script setup lang="ts">
/**
 * 숫자 하나를 크게 보여 주는 장. # 뒤의 숫자는 워드마크와 같은 그라데이션으로 그립니다.
 *
 *   ---
 *   layout: fact
 *   eyebrow: Lines of code indexed
 *   ---
 *   # 117.2B
 *   GitHits가 인덱싱한 오픈소스 코드 라인
 */
defineProps<{
  eyebrow?: string
}>()
</script>

<template>
  <div class="slidev-layout gh-fact gh-has-footer">
    <div class="gh-fact__body gh-layout-body">
      <p v-if="eyebrow" class="gh-eyebrow">
        {{ eyebrow }}
      </p>
      <slot />
    </div>
  </div>
</template>

<style>
.gh-fact {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.gh-fact h1 {
  display: inline-block;
  margin: 10px 0 0;
  padding-bottom: 0.04em;
  background: var(--gh-gradient-brand);
  -webkit-background-clip: text;
  background-clip: text;
  font-size: var(--gh-text-fact);
  line-height: 1;
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
  color: transparent;
  -webkit-text-fill-color: transparent;
}

.gh-fact__body > p:not(.gh-eyebrow) {
  max-width: 30em;
  margin: 18px 0 0;
  font-size: var(--gh-text-h2);
  line-height: 1.45;
  color: var(--gh-muted);
}
</style>
