<script setup lang="ts">
/**
 * 에이전트 터미널 대화. 사례 장에서 실제 세션의 프롬프트, 도구 호출, 결과, 답을 원문 그대로 옮깁니다.
 * 줄마다 클래스로 모양을 고릅니다. HTML 블록 안이라 빈 줄을 두지 않습니다.
 *
 *   <GhTerminal title="claude ~/tusa">
 *   <p class="gh-term-me">모범사례 githits 로 리서치해서 구조를 개선하도록 합시다.</p>
 *   <p class="gh-term-tool"><b>research</b> github:TryGhost/Ghost</p>
 *   <p class="gh-term-out">The permission map used for permission checks is in code</p>
 *   <p class="gh-term-agent">권한 목록은 다섯 곳 모두 코드에 있습니다.</p>
 *   <pre>function canGrant(actor, role) { … }</pre>
 *   </GhTerminal>
 *
 *   gh-term-me     내 입력. 핑크 사람 아이콘, 한 단 올라온 면
 *   gh-term-agent  에이전트의 말. 회색 로봇 아이콘
 *   gh-term-tool   도구 호출. 오렌지 `●`, 첫 `<b>`가 도구 이름
 *   gh-term-out    도구 결과 한 줄. `⎿`로 들여 씀
 *   gh-term-note   흐린 설명 줄
 *   pre            코드. 들여 쓰고 줄바꿈을 그대로 둠
 *   gh-term-ask    선택 창(AskUserQuestion). 안에 gh-term-ask__q(질문, 칩은 gh-term-ask__chip),
 *                  gh-term-ask__opt(선택지, 고른 것은 is-picked), gh-term-ask__desc(선택지 설명)
 */
defineProps<{
  /** 창 머리의 모노 라벨. 예: claude ~/tusa */
  title?: string
}>()
</script>

<template>
  <div class="gh-terminal">
    <div class="gh-terminal__bar" aria-hidden="true">
      <span class="gh-terminal__dot" />
      <span class="gh-terminal__dot" />
      <span class="gh-terminal__dot" />
      <span v-if="title" class="gh-terminal__title">{{ title }}</span>
    </div>
    <div class="gh-terminal__body">
      <slot />
    </div>
  </div>
</template>

<style>
.gh-terminal {
  overflow: hidden;
  border-radius: var(--gh-radius-box);
  background: var(--gh-panel-soft);
  box-shadow: inset 0 0 0 1px var(--gh-line);
  font-family: var(--gh-font-mono);
  font-size: var(--gh-text-code);
  line-height: 1.6;
  color: var(--gh-ink);
}

.gh-terminal__bar {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-bottom: 1px solid var(--gh-line);
}

.gh-terminal__dot {
  width: 10px;
  height: 10px;
  border-radius: 999px;
  background: var(--gh-line);
}

.gh-terminal__title {
  margin-left: 10px;
  color: var(--gh-dim);
}

.gh-terminal__body {
  padding: 12px 16px 14px;
}

.gh-terminal__body > * {
  margin: 0;
}

.gh-terminal__body > * + * {
  margin-top: 8px;
}

.gh-terminal__body > .gh-term-out,
.gh-terminal__body > pre,
.gh-terminal__body > ul {
  margin-top: 2px;
}

.gh-term-me,
.gh-term-agent,
.gh-term-tool,
.gh-term-note {
  padding-left: 1.3em;
  text-indent: -1.3em;
}

.gh-term-me::before,
.gh-term-agent::before,
.gh-term-tool::before,
.gh-term-note::before {
  display: inline-block;
  width: 1.3em;
  text-indent: 0;
}

/* 누가 말했는지: 나는 사람 아이콘(핑크), 에이전트는 로봇 아이콘(회색). lucide user-round, bot의 선을 마스크로 씁니다. */
.gh-term-me,
.gh-term-agent {
  padding-left: 1.6em;
  text-indent: -1.6em;
}

.gh-term-me::before,
.gh-term-agent::before {
  content: '';
  width: 1.15em;
  height: 1.15em;
  margin-right: 0.45em;
  vertical-align: -0.22em;
  mask: var(--gh-term-icon) center / contain no-repeat;
}

.gh-term-me::before {
  --gh-term-icon: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><circle cx='12' cy='8' r='5'/><path d='M20 21a8 8 0 0 0-16 0'/></svg>");
  background: var(--gh-primary);
}

.gh-term-agent::before {
  --gh-term-icon: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M12 8V4H8'/><rect width='16' height='12' x='4' y='8' rx='2'/><path d='M2 14h2m16 0h2m-7-1v2m-6-2v2'/></svg>");
  background: var(--gh-muted);
}

/* 내 입력은 한 단 올라온 면에 둬서 에이전트 쪽 줄과 갈라 보이게 합니다. */
.gh-term-me {
  padding: 6px 10px 6px calc(10px + 1.6em);
  border-radius: var(--gh-radius-card);
  background: var(--gh-panel);
}

.gh-term-note::before {
  content: '●';
  color: var(--gh-dim);
}

/*
 * 에이전트가 묻고 내가 고르는 선택 창(AskUserQuestion). 머리 칩과 질문, 번호 붙은 선택지.
 * 고른 선택지(is-picked)는 핑크 ❯ 와 핑크 글자, 나머지는 흐리게.
 */
.gh-term-ask {
  margin-left: 1.3em;
  padding: 8px 12px;
  border: 1px solid var(--gh-line);
  border-radius: var(--gh-radius-card);
  counter-reset: gh-term-ask;
}

.gh-term-ask > * {
  margin: 0;
}

.gh-term-ask__chip {
  display: inline-block;
  margin-right: 0.8em;
  padding: 0 0.5em;
  border-radius: 4px;
  background: var(--gh-panel);
  color: var(--gh-muted);
}

.gh-term-ask__q {
  margin-bottom: 4px;
  color: var(--gh-ink);
}

.gh-term-ask__opt {
  counter-increment: gh-term-ask;
  color: var(--gh-dim);
}

.gh-term-ask__opt::before {
  content: '  ' counter(gh-term-ask) '. ';
  white-space: pre;
}

.gh-term-ask__opt.is-picked {
  color: var(--gh-primary);
}

.gh-term-ask__opt.is-picked::before {
  content: '❯ ' counter(gh-term-ask) '. ';
}

.gh-term-ask__desc {
  padding-left: 3.5ch;
  color: var(--gh-muted);
}

.gh-term-note {
  color: var(--gh-dim);
}

.gh-term-tool {
  color: var(--gh-muted);
}

.gh-term-tool::before {
  content: '●';
  color: var(--gh-secondary);
}

.gh-term-tool > b {
  margin-right: 0.6em;
  font-weight: 500;
  color: var(--gh-secondary);
}

.gh-term-out {
  padding-left: 2.6em;
  text-indent: -1.3em;
  color: var(--gh-muted);
}

.gh-term-out::before {
  content: '⎿';
  display: inline-block;
  width: 1.3em;
  text-indent: 0;
  color: var(--gh-dim);
}

.gh-terminal__body > pre {
  padding: 0 0 0 1.3em;
  background: none;
  font: inherit;
  color: var(--gh-ink);
  white-space: pre;
}

.gh-terminal__body > ul {
  padding-left: 1.3em;
  list-style: none;
}

.gh-terminal__body > ul > li {
  position: static;
  margin: 0;
  padding-left: 1.3em;
  line-height: inherit;
  text-indent: -1.3em;
}

.gh-terminal__body > ul > li::before {
  content: '-';
  position: static;
  display: inline-block;
  width: 1.3em;
  height: auto;
  background: none;
  text-indent: 0;
  color: var(--gh-dim);
}
</style>
