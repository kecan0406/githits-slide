<script setup lang="ts">
/**
 * 카드. 사이트 "Planning agents" 같은 쓰임새 카드이고, 아이콘을 붙이면 기능 타일 모양이 됩니다.
 *
 *   <GhCard title="계획 에이전트" icon="i-githits-index">계획 전에 기존 해법을 찾습니다.</GhCard>
 */
withDefaults(defineProps<{
  title?: string
  /** UnoCSS 아이콘 클래스. 예: i-githits-index */
  icon?: string
  /** 아이콘 색 */
  accent?: 'primary' | 'secondary'
}>(), {
  accent: 'primary',
})
</script>

<template>
  <div class="gh-card" :class="`gh-card--${accent}`">
    <span v-if="icon" class="gh-card__icon" aria-hidden="true">
      <span :class="icon" />
    </span>
    <div class="gh-card__body">
      <div v-if="title" class="gh-card__title">
        {{ title }}
      </div>
      <div class="gh-card__text">
        <slot />
      </div>
    </div>
  </div>
</template>

<style>
.gh-card {
  --gh-card-accent: var(--gh-primary);
  display: flex;
  gap: 14px;
  padding: 18px 20px;
  border-radius: var(--gh-radius-card);
  background: var(--gh-panel-soft);
}

.gh-card--secondary {
  --gh-card-accent: var(--gh-secondary);
}

.gh-card__icon {
  display: inline-flex;
  flex: none;
  align-self: flex-start;
  padding: 8px;
  border-radius: var(--gh-radius-card);
  background: color-mix(in srgb, var(--gh-card-accent) 12%, transparent);
  font-size: 18px;
  color: var(--gh-card-accent);
}

.gh-card__icon > span {
  width: 1em;
  height: 1em;
}

.gh-card__title {
  font-size: 16px;
  font-weight: 500;
  line-height: 1.4;
  color: var(--gh-ink);
}

.gh-card__text {
  margin-top: 6px;
  font-size: 14px;
  line-height: 1.55;
  color: var(--gh-muted);
}

.gh-card__text > * {
  margin: 0;
}
</style>
