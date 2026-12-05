<script setup lang="ts">
/**
 * GitHits 호출 흐름. 세션에서 부른 도구를 시각 순서로 세로로 늘어놓습니다. 결정적이었던 호출 하나에
 * `key`를 주면 핑크 세로선과 `note`(그 호출이 돌려준 한 줄)가 붙습니다.
 *
 *   <GhCallFlow title="GitHits 호출 흐름" :calls="[
 *     { time: '16:25', tool: 'research', target: 'Kubernetes' },
 *     { time: '16:28', tool: 'read', target: 'Ghost permissions-data.ts', note: '“No migration is needed.”', key: true },
 *   ]" />
 */
export interface Call {
  /** 시각. 예: 16:25 */
  time?: string
  /** 도구 이름. 여러 개면 공백으로 띄움. 예: grep read. 비우면 흐린 요약 줄 */
  tool?: string
  /** 대상 */
  target?: string
  /** key 호출 아래 붙는 결과 한 줄 */
  note?: string
  /** 결정적이었던 호출. 한 장에 하나 */
  key?: boolean
}

defineProps<{
  calls: Call[]
  /** 목록 위 회색 라벨 */
  title?: string
}>()
</script>

<template>
  <div class="gh-call-flow">
    <div v-if="title" class="gh-call-flow__title">
      {{ title }}
    </div>
    <ol class="gh-call-flow__list">
      <li v-for="(call, index) in calls" :key="index" class="gh-call-flow__item" :class="{ 'gh-call-flow__item--key': call.key, 'gh-call-flow__item--summary': !call.tool }">
        <span v-if="call.time" class="gh-call-flow__time">{{ call.time }}</span>
        <code v-for="tool in (call.tool ?? '').split(' ').filter(Boolean)" :key="tool" class="gh-call-flow__tool">{{ tool }}</code>
        <span v-if="call.target" class="gh-call-flow__target">{{ call.target }}</span>
        <div v-if="call.key && call.note" class="gh-call-flow__note">
          {{ call.note }}
        </div>
      </li>
    </ol>
  </div>
</template>

<style>
.gh-call-flow {
  font-size: var(--gh-text-small);
  line-height: 1.5;
}

.gh-call-flow__title {
  margin-bottom: 6px;
  font-size: var(--gh-text-small);
  color: var(--gh-dim);
}

.slidev-layout .gh-call-flow__list {
  margin: 0;
  padding: 0 0 0 16px;
  border-left: 1px solid var(--gh-line);
  list-style: none;
}

.slidev-layout .gh-call-flow__item {
  position: static;
  margin: 0;
  padding: 3px 0;
  line-height: 1.5;
  color: var(--gh-muted);
}

.slidev-layout .gh-call-flow__item::before {
  content: none;
}

.gh-call-flow__item--key {
  margin-left: -17px !important;
  padding-left: 15px !important;
  border-left: 2px solid var(--gh-primary);
}

.gh-call-flow__time {
  margin-right: 0.5em;
  font-family: var(--gh-font-mono);
  color: var(--gh-dim);
}

.slidev-layout .gh-call-flow__tool {
  margin-right: 0.4em;
}

.gh-call-flow__item--key .gh-call-flow__target {
  color: var(--gh-ink);
}

.gh-call-flow__item--summary {
  color: var(--gh-dim) !important;
}

.gh-call-flow__note {
  color: var(--gh-ink);
}
</style>
