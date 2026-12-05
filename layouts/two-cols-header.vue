<script setup lang="ts">
/**
 * 제목이 두 단 위에 걸치는 장. 본문은 머리, ::left::와 ::right::는 아래 두 단입니다.
 *
 *   ---
 *   layout: two-cols-header
 *   icon: i-githits-example
 *   ---
 *   # 조사는 맡기고 결과만 받습니다
 *   ::left::
 *   ...
 *   ::right::
 *   ...
 */
defineProps<{
  eyebrow?: string
  /** UnoCSS 아이콘 클래스. 머리의 첫 요소에 매달립니다. */
  icon?: string
  /** 두 단을 감싸는 격자에 붙는 클래스(예: grid-cols-[2fr_3fr]) */
  layoutClass?: string
}>()
</script>

<template>
  <div class="slidev-layout gh-two-cols-header gh-has-footer">
    <p v-if="eyebrow" class="gh-eyebrow gh-layout-eyebrow">
      {{ eyebrow }}
    </p>
    <div class="gh-layout-body">
      <span v-if="icon" class="gh-heading-icon" :class="icon" aria-hidden="true" />
      <slot />
    </div>
    <div class="gh-two-cols__grid gh-two-cols-header__grid" :class="layoutClass">
      <div class="gh-layout-body">
        <slot name="left" />
      </div>
      <div class="gh-layout-body">
        <slot name="right" />
      </div>
    </div>
  </div>
</template>

<style>
.gh-two-cols-header__grid {
  margin-top: 24px;
}
</style>
