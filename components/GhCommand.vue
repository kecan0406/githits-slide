<script setup lang="ts">
/**
 * 한 줄 명령어 상자. 사이트 "Get your agents started"의 `npx githits@latest init` 상자입니다.
 * 여러 줄 터미널 세션은 ```bash 코드 블록으로 씁니다.
 *
 *   <GhCommand command="npx githits@latest init" label="Terminal" />
 */
defineProps<{
  command: string
  /** 상자 위 핑크 모노 라벨 */
  label?: string
}>()
</script>

<template>
  <figure class="gh-command">
    <figcaption v-if="label" class="gh-command__label">
      {{ label }}
    </figcaption>
    <pre class="gh-command__line"><span class="gh-command__prompt" aria-hidden="true">$</span>{{ command }}</pre>
  </figure>
</template>

<style>
:where(.gh-command) {
  margin: 16px 0;
}

.gh-command {
  padding: 14px 18px;
  border-radius: var(--gh-radius-box);
  background: var(--gh-panel-soft);
  box-shadow: inset 0 0 0 1px var(--gh-line);
}

.gh-command__label {
  margin-bottom: 8px;
  font-family: var(--gh-font-mono);
  font-size: var(--gh-text-micro);
  line-height: 1.4;
  color: var(--gh-primary);
}

.gh-command__line {
  margin: 0;
  font-family: var(--gh-font-mono);
  font-size: 16px;
  line-height: 1.6;
  color: var(--gh-muted);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.gh-command__prompt {
  margin-right: 0.7em;
  color: var(--gh-primary);
  user-select: none;
}
</style>
