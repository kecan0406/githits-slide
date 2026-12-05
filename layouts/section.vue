<script setup lang="ts">
import { computed } from 'vue'

/**
 * 섹션 전환 장. 그라데이션 큰 번호(01, 02 …), 제목, 한 줄 설명. 구체가 표지보다 크게 걸칩니다.
 *
 *   ---
 *   layout: section
 *   number: 2
 *   ---
 *   # 도구 구성
 *   결정적 도구와 에이전트형 도구
 */
const props = defineProps<{
  /** 섹션 번호. 두 자리로 맞춰 그립니다. 없으면 번호를 그리지 않습니다. */
  number?: number | string
}>()

const label = computed(() => (props.number === undefined ? '' : String(props.number).padStart(2, '0')))
</script>

<template>
  <div class="slidev-layout gh-section">
    <GhSphere class="gh-backdrop-sphere gh-section__sphere" :seed="11" :rotate="[-14, 36, -8]" />
    <div class="gh-section__body gh-layout-body">
      <div v-if="label" class="gh-section__number gh-gradient-text">
        {{ label }}
      </div>
      <slot />
    </div>
  </div>
</template>

<style>
.gh-section {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.gh-section__sphere {
  width: 70%;
}

.gh-section__body {
  max-width: 70%;
}

.gh-section__number {
  display: inline-block;
  margin: 0 0 14px;
  padding-bottom: 0.04em;
  font-family: var(--gh-font-display);
  font-size: 120px;
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.03em;
}

.gh-section h1 {
  margin: 0;
  font-size: var(--gh-text-display);
  line-height: 1.18;
  letter-spacing: -0.02em;
}

.gh-section__body > p {
  max-width: 32em;
  margin: 16px 0 0;
  font-size: var(--gh-text-lead);
  color: var(--gh-muted);
}
</style>
