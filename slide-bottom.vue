<script setup lang="ts">
import { computed, unref } from 'vue'
import { useSlideContext } from '@slidev/client'

/**
 * 본문 장 아래의 공통 줄: 워드마크, 발표 제목(headmatter title), 쪽 번호.
 * 표지, 섹션, 끝 장과 화면을 꽉 채우는 Slidev 기본 레이아웃에는 그리지 않습니다.
 */
const HIDDEN_LAYOUTS = new Set(['cover', 'section', 'end', 'full', 'none', 'iframe', 'image'])

const { $frontmatter, $page, $slidev } = useSlideContext()

// $frontmatter는 ref가 아니라 장마다 주입되는 일반 객체입니다.
const frontmatter = $frontmatter as Record<string, unknown>
const page = computed(() => Number(unref($page)))
const visible = computed(() => {
  const layout = typeof frontmatter.layout === 'string' ? frontmatter.layout : (page.value === 1 ? 'cover' : 'default')
  return !HIDDEN_LAYOUTS.has(layout)
})
const title = computed(() => $slidev.configs.title)
</script>

<template>
  <footer v-if="visible" class="gh-footer">
    <GhWordmark :size="12" />
    <span class="gh-footer__title">{{ title }}</span>
    <span class="gh-footer__page">{{ String(page).padStart(2, '0') }}</span>
  </footer>
</template>

<style>
.gh-footer {
  position: absolute;
  right: var(--gh-pad-x);
  bottom: 18px;
  left: var(--gh-pad-x);
  display: flex;
  align-items: center;
  gap: 14px;
  font-family: var(--gh-font-mono);
  font-size: 11px;
  line-height: 1;
  color: var(--gh-dim);
  pointer-events: none;
}

.gh-footer__title {
  flex: 1;
  overflow: hidden;
  letter-spacing: 0.04em;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.gh-footer__page {
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.08em;
}
</style>
