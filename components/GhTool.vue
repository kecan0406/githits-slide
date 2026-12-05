<script setup lang="ts">
/**
 * 도구 한 줄. 오렌지 모노 이름과 그 아래 가는 오렌지 선, 설명(슬롯)으로 이루어집니다.
 * 사이트 "Tools for software factories" 표의 한 칸과 같은 모양입니다.
 *
 *   <GhTool name="search">키워드나 API 이름으로 코드 찾기</GhTool>
 */
defineProps<{
  /** 도구, 명령, API 이름 */
  name: string
}>()
</script>

<template>
  <div class="gh-tool">
    <span class="gh-tool__name">{{ name }}</span>
    <div class="gh-tool__desc">
      <slot />
    </div>
  </div>
</template>

<style>
:where(.gh-tool) {
  margin: 0 0 18px;
}

.gh-tool__name {
  display: block;
  padding-bottom: 6px;
  border-bottom: 1px solid var(--gh-secondary-700);
  font-family: var(--gh-font-mono);
  font-size: 15px;
  font-weight: 500;
  line-height: 1.5;
  color: var(--gh-secondary);
  overflow-wrap: anywhere;
}

.gh-tool__desc {
  margin-top: 8px;
  font-size: var(--gh-text-small);
  line-height: 1.55;
  color: var(--gh-muted);
}

.gh-tool__desc > * {
  margin: 0;
}
</style>
