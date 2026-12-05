<script setup lang="ts">
/**
 * 알약 모양 라벨. 기본은 테두리만 있는 칩(레지스트리, 커넥터 목록), solid는 핑크 CTA입니다.
 * CTA(solid)는 한 장에 하나만 둡니다.
 *
 *   <GhPill>npm</GhPill>
 *   <GhPill icon="i-githits-api">Claude connector</GhPill>
 *   <GhPill solid>npx githits@latest init</GhPill>
 */
withDefaults(defineProps<{
  solid?: boolean
  /** UnoCSS 아이콘 클래스. 예: i-githits-api */
  icon?: string
}>(), {
  solid: false,
})
</script>

<template>
  <span class="gh-pill" :class="{ 'gh-pill--solid': solid }">
    <span v-if="icon" class="gh-pill__icon" :class="icon" aria-hidden="true" />
    <slot />
  </span>
</template>

<style>
.gh-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border: 1px solid var(--gh-line);
  border-radius: var(--gh-radius-pill);
  font-size: 14px;
  line-height: 1.4;
  color: var(--gh-muted);
  white-space: nowrap;
}

/* 핑크 위 흰 글자는 대비 3.0:1이라 큰 글자 기준(굵게 18.66px 이상)에 맞춰 19px 600으로 씁니다. */
.gh-pill--solid {
  padding: 10px 24px;
  border-color: var(--gh-primary);
  background: var(--gh-primary);
  box-shadow: var(--gh-shadow-cta);
  font-size: 19px;
  font-weight: 600;
  color: var(--gh-ink);
}

.gh-pill__icon {
  width: 1.05em;
  height: 1.05em;
}
</style>
