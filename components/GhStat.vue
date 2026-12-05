<script setup lang="ts">
/**
 * 지표 카드. 사이트 인덱스 규모 카드(117.2B lines of code)와 같은 모양입니다.
 * 네 개를 `grid grid-cols-4 gap-4`로 늘어놓는 것이 기본입니다.
 *
 *   <GhStat value="117.2B" label="코드 라인" />
 */
defineProps<{
  value: string
  label: string
}>()
</script>

<template>
  <div class="gh-stat">
    <div class="gh-stat__value">
      {{ value }}
    </div>
    <div class="gh-stat__label">
      {{ label }}
    </div>
  </div>
</template>

<style>
.gh-stat {
  padding: 18px 18px 20px;
  border-radius: var(--gh-radius-card);
  background: var(--gh-gradient-tint), var(--gh-panel-soft);
  box-shadow: inset 0 0 0 1px var(--gh-line);
}

.gh-stat__value {
  font-family: var(--gh-font-sans);
  font-size: var(--gh-text-stat);
  font-weight: 700;
  line-height: 1;
  letter-spacing: 0.02em;
  font-variant-numeric: tabular-nums;
  color: var(--gh-ink);
}

.gh-stat__label {
  margin-top: 10px;
  font-size: 14px;
  line-height: 1.4;
  color: var(--gh-muted);
}
</style>
