<script setup lang="ts">
/**
 * 두 단. 본문은 왼쪽, ::right:: 아래는 오른쪽입니다(Slidev two-cols와 같은 문법).
 * 제목을 두 단 위에 걸치려면 two-cols-header를 씁니다.
 *
 *   ---
 *   layout: two-cols
 *   ---
 *   # 왼쪽 제목
 *   ::right::
 *   ```ts
 *   ...
 *   ```
 */
defineProps<{
  eyebrow?: string
  /** UnoCSS 아이콘 클래스. 왼쪽 단 첫 요소에 매달립니다. */
  icon?: string
  /** 두 단을 감싸는 격자에 붙는 클래스(예: grid-cols-[2fr_3fr]) */
  layoutClass?: string
}>()
</script>

<template>
  <div class="slidev-layout gh-two-cols gh-has-footer">
    <p v-if="eyebrow" class="gh-eyebrow gh-layout-eyebrow">
      {{ eyebrow }}
    </p>
    <div class="gh-two-cols__grid" :class="layoutClass">
      <div class="gh-layout-body">
        <span v-if="icon" class="gh-heading-icon" :class="icon" aria-hidden="true" />
        <slot />
        <slot name="left" />
      </div>
      <div class="gh-layout-body">
        <slot name="right" />
      </div>
    </div>
  </div>
</template>
