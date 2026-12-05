<script setup lang="ts">
/**
 * 표지. 왼쪽 위 워드마크, 아래쪽에 eyebrow, 제목(# ...), 부제(문단), 발표 정보(meta).
 * 오른쪽 아래로 와이어프레임 구체가 반쯤 걸칩니다(사이트 첫 화면).
 *
 *   ---
 *   layout: cover
 *   eyebrow: GitHits Talk 2026
 *   meta: 발표자, 행사명, 날짜
 *   ---
 *   # 에이전트가 오픈소스를<br>제대로 쓰게 하려면
 *   버전 인지형 오픈소스 인덱스, GitHits
 */
defineProps<{
  eyebrow?: string
  meta?: string
}>()
</script>

<template>
  <div class="slidev-layout gh-cover">
    <GhSphere class="gh-backdrop-sphere" />
    <GhWordmark class="gh-cover__wordmark" />
    <div class="gh-cover__body gh-layout-body">
      <p v-if="eyebrow" class="gh-eyebrow">
        {{ eyebrow }}
      </p>
      <slot />
    </div>
    <p v-if="meta" class="gh-cover__meta">
      <GhPulse>{{ meta }}</GhPulse>
    </p>
  </div>
</template>

<style>
.gh-cover {
  display: flex;
  flex-direction: column;
}

.gh-cover__wordmark,
.gh-cover__meta {
  position: relative;
}

.gh-cover__body {
  max-width: 72%;
  margin-top: auto;
}

.gh-cover h1 {
  margin: 14px 0 0;
  font-size: var(--gh-text-hero);
  line-height: 1.16;
  letter-spacing: -0.02em;
}

.gh-cover__body > p:not(.gh-eyebrow) {
  max-width: 34em;
  margin: 18px 0 0;
  font-size: var(--gh-text-lead);
  line-height: 1.6;
  color: var(--gh-muted);
}

.gh-cover__meta {
  margin: 36px 0 0;
  font-size: 14px;
  color: var(--gh-dim);
}
</style>
