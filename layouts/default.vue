<script setup lang="ts">
/**
 * 기본 본문 장. 제목 위 eyebrow(핑크 라벨)와 제목 왼쪽 여백에 매달리는 아이콘을 frontmatter로 받습니다.
 * 아이콘은 본문의 첫 요소(보통 # 제목)의 첫 줄에 맞춰집니다.
 *
 *   ---
 *   eyebrow: Deterministic
 *   icon: i-githits-code
 *   ---
 *   # 코드, 문서, 패키지를 같은 도구로 읽습니다
 */
defineProps<{
  eyebrow?: string
  /** UnoCSS 아이콘 클래스(예: i-githits-code). 사이트 섹션 제목의 핑크 아이콘입니다. */
  icon?: string
}>()
</script>

<template>
  <div class="slidev-layout gh-default gh-has-footer">
    <p v-if="eyebrow" class="gh-eyebrow gh-layout-eyebrow">
      {{ eyebrow }}
    </p>
    <div class="gh-layout-body">
      <span v-if="icon" class="gh-heading-icon" :class="icon" aria-hidden="true" />
      <slot />
    </div>
  </div>
</template>
