<script setup lang="ts">
import { computed } from 'vue'

/**
 * githits.com의 문제 일러스트 4종(public/brand/illustrations). 섹션 장이나 문제 제기 장에 한 장씩 씁니다.
 * 기본은 장식(alt="")이고, 뜻을 전하는 그림이면 alt를 적습니다(그대로 <img>에 붙습니다).
 *
 *   <GhIllustration name="fragmented-torus" class="w-[320px]" />
 */
const props = defineProps<{
  name: 'context-eclipse' | 'fragile-patterns' | 'fragmented-torus' | 'recursive-sink'
}>()

const src = computed(() => `${import.meta.env.BASE_URL}brand/illustrations/${props.name}.svg`)
</script>

<template>
  <img class="gh-illustration" :src="src" alt="">
</template>

<style>
:where(.gh-illustration) {
  display: block;
  width: 100%;
  height: auto;
}
</style>
