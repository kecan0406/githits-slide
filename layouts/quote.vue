<script setup lang="ts">
/**
 * 인용 장. 인용문은 > 로, 출처는 그 아래 문단으로 씁니다.
 *
 *   ---
 *   layout: quote
 *   ---
 *   > Equip your agents to use open source right.
 *
 *   githits.com
 */
</script>

<template>
  <div class="slidev-layout gh-quote gh-has-footer">
    <div class="gh-quote__body gh-layout-body">
      <span class="gh-quote__mark" aria-hidden="true">“</span>
      <slot />
    </div>
  </div>
</template>

<style>
.gh-quote {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.gh-quote__body {
  max-width: 84%;
}

.gh-quote__mark {
  display: block;
  height: 46px;
  font-family: var(--gh-font-display);
  font-size: 104px;
  font-weight: 600;
  line-height: 0.9;
  color: var(--gh-primary);
}

.gh-quote blockquote {
  margin: 0;
  padding: 0;
  border: 0;
  font-family: var(--gh-font-display);
  font-size: 36px;
  font-weight: 500;
  line-height: 1.3;
  letter-spacing: -0.015em;
  color: var(--gh-ink);
}

.gh-quote__body > p {
  margin: 26px 0 0;
  font-size: var(--gh-text-small);
  color: var(--gh-dim);
}
</style>
