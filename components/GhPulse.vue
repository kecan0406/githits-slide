<script setup lang="ts">
/**
 * 맥박처럼 뛰는 핑크 점과 라벨. 사이트의 "Indexing now", "SOC 2 Type II in progress" 표시입니다.
 * 진행 중이거나 살아 있는 상태에만 씁니다.
 *
 *   <GhPulse>Indexing now</GhPulse>
 */
</script>

<template>
  <span class="gh-pulse">
    <span class="gh-pulse__dot" aria-hidden="true" />
    <slot />
  </span>
</template>

<style>
.gh-pulse {
  display: inline-flex;
  align-items: center;
  gap: 0.7em;
}

.gh-pulse__dot {
  position: relative;
  flex: none;
  width: 0.42em;
  height: 0.42em;
}

/* 크기만 바뀌고 투명도는 그대로라 PDF로 뽑아도 테두리가 보입니다. */
.gh-pulse__dot::before {
  content: '';
  position: absolute;
  inset: -0.22em;
  border-radius: 50%;
  background: rgb(255 79 174 / 0.3);
  animation: gh-pulse-beat 1.2s ease-out infinite;
}

.gh-pulse__dot::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: var(--gh-primary);
}

@keyframes gh-pulse-beat {
  0%,
  100% {
    transform: scale(0.75);
  }

  50% {
    transform: scale(1.1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .gh-pulse__dot::before {
    animation: none;
  }
}
</style>
