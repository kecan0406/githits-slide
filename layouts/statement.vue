<script setup lang="ts">
/**
 * 큰 문장 하나만 두는 전환 장. 핵심 낱말 하나는 <mark>로 형광펜 강조합니다.
 *
 *   ---
 *   layout: statement
 *   ---
 *   # 에이전트에게 필요한 것은 <mark>맞는 버전</mark>의 코드입니다
 */
defineProps<{
  eyebrow?: string
}>()
</script>

<template>
  <div class="slidev-layout gh-statement gh-has-footer">
    <div class="gh-statement__body gh-layout-body">
      <p v-if="eyebrow" class="gh-eyebrow">
        {{ eyebrow }}
      </p>
      <slot />
    </div>
  </div>
</template>

<style>
.gh-statement {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.gh-statement__body {
  max-width: 86%;
}

.gh-statement h1 {
  margin: 14px 0 0;
  font-size: var(--gh-text-display);
  line-height: 1.32;
  letter-spacing: -0.02em;
}

.gh-statement__body > p:not(.gh-eyebrow) {
  margin: 20px 0 0;
  font-size: var(--gh-text-lead);
  color: var(--gh-muted);
}
</style>
