<script setup lang="ts">
/**
 * 가운데 정렬 장. 짧은 문장, 명령어 하나, 그림 하나처럼 한 가지만 둘 때 씁니다.
 */
</script>

<template>
  <div class="slidev-layout gh-center gh-has-footer">
    <div class="gh-center__body gh-layout-body">
      <slot />
    </div>
  </div>
</template>

<style>
.gh-center {
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.gh-center__body {
  max-width: 80%;
}
</style>
