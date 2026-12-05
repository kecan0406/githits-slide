<script setup lang="ts">
/**
 * 사이트 일러스트 아래의 HUD 상자. 테두리 안에 모노 기호를 넓게 띄워 씁니다.
 * 장식이라 뜻을 담지 않습니다. 섹션 장이나 일러스트 옆에 한두 개만 둡니다.
 *
 *   <GhHud text="? 0 ? 0" />
 *   <GhHud text="! | ! | !" tone="secondary" />
 */
withDefaults(defineProps<{
  text: string
  tone?: 'primary' | 'secondary'
}>(), {
  tone: 'primary',
})
</script>

<template>
  <span class="gh-hud" :class="`gh-hud--${tone}`" aria-hidden="true">{{ text }}</span>
</template>

<style>
.gh-hud {
  display: inline-block;
  padding: 5px calc(14px - 0.3em) 5px 14px;
  border: 1px solid rgb(255 255 255 / 0.75);
  font-family: var(--gh-font-mono);
  font-size: 13px;
  line-height: 1.4;
  letter-spacing: 0.3em;
  white-space: pre;
}

.gh-hud--primary {
  color: var(--gh-primary);
}

.gh-hud--secondary {
  color: var(--gh-secondary);
}
</style>
