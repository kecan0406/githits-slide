<script setup lang="ts">
/**
 * 단계를 핑크 화살표로 잇는 한 줄. 사이트 "Search, grep, read → explanation with sources"입니다.
 *
 *   <GhFlow :steps="['search, grep, read', '출처가 달린 설명']" />
 */
defineProps<{
  steps: string[]
}>()
</script>

<template>
  <p class="gh-flow">
    <template v-for="(step, index) in steps" :key="index">
      <span v-if="index > 0" class="gh-flow__arrow i-githits-arrow" aria-hidden="true" />
      <span>{{ step }}</span>
    </template>
  </p>
</template>

<style>
:where(.gh-flow) {
  margin: 10px 0;
}

.gh-flow {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 8px;
  font-size: 14px;
  line-height: 1.5;
  color: var(--gh-dim);
}

.gh-flow__arrow {
  width: 1.05em;
  height: 1.05em;
  color: var(--gh-primary);
}
</style>
