---
theme: none
title: githits-slide 디자인 시스템
info: |
  githits.com을 해체 분석해 만든 Slidev 디자인 시스템의 쇼케이스 덱입니다.
  레이아웃과 컴포넌트를 한 번씩 모두 씁니다.
colorSchema: dark
favicon: /brand/githits-icon.svg
htmlAttrs:
  lang: ko
drawings:
  persist: false
exportFilename: githits-showcase
layout: cover
eyebrow: githits-slide design system
meta: 쇼케이스 덱, 2026-11-28
---

# GitHits 발표를 위한<br>슬라이드 디자인 시스템

githits.com의 색, 글꼴, 모티프를 Slidev 레이아웃과 컴포넌트로 옮겼습니다.

<!--
layout: cover. eyebrow, meta는 frontmatter로, 제목과 부제는 본문으로 씁니다.
-->

---
eyebrow: Tokens / Color
icon: i-githits-tools
---

# 다크 캔버스 위에 핑크와 오렌지, 두 색만 씁니다

<div class="grid grid-cols-6 gap-x-4 gap-y-5 mt-7 text-[13px] leading-snug">
<div><div class="h-12 rounded-md bg-gh-bg border border-gh-line"></div><div class="mt-2 text-gh-ink">bg</div><code>#13161a</code></div>
<div><div class="h-12 rounded-md bg-gh-panel-soft"></div><div class="mt-2 text-gh-ink">panel-soft</div><code>#1b2028</code></div>
<div><div class="h-12 rounded-md bg-gh-panel"></div><div class="mt-2 text-gh-ink">panel</div><code>#21262d</code></div>
<div><div class="h-12 rounded-md bg-gh-line"></div><div class="mt-2 text-gh-ink">line</div><code>#2a303a</code></div>
<div><div class="h-12 rounded-md bg-gh-ink"></div><div class="mt-2 text-gh-ink">ink</div><code>#ffffff</code></div>
<div><div class="h-12 rounded-md bg-gh-muted"></div><div class="mt-2 text-gh-ink">muted</div><code>#d5d9df</code></div>
<div><div class="h-12 rounded-md bg-gh-dim"></div><div class="mt-2 text-gh-ink">dim</div><code>#abb2bf</code></div>
<div><div class="h-12 rounded-md bg-gh-primary"></div><div class="mt-2 text-gh-ink">primary</div><code>#ff4fae</code></div>
<div><div class="h-12 rounded-md bg-gh-secondary"></div><div class="mt-2 text-gh-ink">secondary</div><code>#ff872f</code></div>
<div><div class="h-12 rounded-md bg-gh-secondary-700"></div><div class="mt-2 text-gh-ink">secondary-700</div><code>#7c4822</code></div>
<div><div class="h-12 rounded-md" style="background: var(--gh-gradient-brand)"></div><div class="mt-2 text-gh-ink">gradient</div><code>워드마크 전용</code></div>
</div>

<!--
값은 githits.com :root 변수(2026-11-28)와 같습니다. 원본은 styles/tokens.ts 하나입니다.
-->

---
eyebrow: Tokens / Type
icon: i-githits-docs
---

# 제목은 Lexend, 본문은 Onest, 한글은 Pretendard

<div class="grid grid-cols-[120px_1fr] gap-x-6 gap-y-4 mt-6 items-baseline">
<span class="gh-label">Hero 54</span><span class="font-display text-[54px] leading-none font-600 text-gh-ink tracking-[-0.02em]">Open source, 오픈소스</span>
<span class="gh-label">H1 34</span><span class="font-display text-[34px] leading-tight font-600 text-gh-ink">버전 인지형 인덱스, Version-aware</span>
<span class="gh-label">Lead 20</span><span class="gh-lead">부제와 리드 문단은 muted 색으로 씁니다.</span>
<span class="gh-label">Body 18</span><span>본문은 Onest가 라틴 글자를, Pretendard가 한글을 그립니다. 0123456789</span>
<span class="gh-label">Eyebrow 12</span><span class="gh-eyebrow">Deterministic tools</span>
<span class="gh-label">Mono 14</span><code>githits search "OAuth2PasswordBearer" --in pypi:fastapi</code>
</div>

---
eyebrow: Deterministic
icon: i-githits-code
---

# 코드, 문서, 패키지를 같은 도구로 읽습니다

<div class="grid grid-cols-3 gap-x-8 mt-7">
<div>
<p class="gh-label flex items-center gap-2 mb-5"><span class="i-githits-code text-gh-primary text-base" />Code</p>
<GhTool name="search">키워드나 API 이름으로 코드 찾기</GhTool>
<GhTool name="grep">정확한 텍스트, 정규식 매치</GhTool>
<GhTool name="read">버전별 파일, 줄 범위, 심볼 읽기</GhTool>
</div>
<div>
<p class="gh-label flex items-center gap-2 mb-5"><span class="i-githits-documentation text-gh-primary text-base" />Documentation</p>
<GhTool name="search">키워드로 문서 섹션 찾기</GhTool>
<GhTool name="list">문서 페이지 목록 보기</GhTool>
<GhTool name="read">제목 선택자로 섹션 읽기</GhTool>
</div>
<div>
<p class="gh-label flex items-center gap-2 mb-5"><span class="i-githits-package text-gh-primary text-base" />Package intelligence</p>
<GhTool name="pkg_info">상태, 채택도, 라이선스</GhTool>
<GhTool name="pkg_vulns">알려진 취약점과 영향 버전</GhTool>
<GhTool name="pkg_upgrade_review">업그레이드 전 보안, 의존성 변화</GhTool>
</div>
</div>

<!--
GhTool. 도구 설명은 githits.com 도구 표를 옮겼습니다(2026-11-28).
-->

---
layout: two-cols-header
eyebrow: Agentic
icon: i-githits-example
layoutClass: grid-cols-[2fr_3fr]
---

# 조사와 예제 생성은 GitHits에 맡깁니다

::left::

<GhTool name="research">패키지나 저장소가 어떻게 동작하는지 묻고, 출처가 달린 답을 받습니다.</GhTool>
<GhFlow :steps="['search, grep, read', '출처가 달린 설명']" />

<GhTool name="example" class="mt-8">다른 오픈소스 프로젝트의 방식에 근거한 예제 코드를 받습니다.</GhTool>
<GhFlow :steps="['여러 프로젝트의 출처', '생성된 예제']" />

::right::

<GhCommand label="Terminal" command="npx githits@latest init" />

```bash
githits research npm:express \
  "How does Express handle errors passed to next()?"
githits example --lang typescript \
  "stream a large file upload to S3 with progress"
```

<!--
layout: two-cols-header. GhTool, GhFlow, GhCommand, bash 코드 블록.
-->

---
eyebrow: 사례
---

# 사례는 터미널 대화와 호출 흐름으로 보여 줍니다

<div class="mt-3 grid grid-cols-[1fr_320px] gap-4">
<GhTerminal title="claude ~/project">
<p class="gh-term-me">Express 가 next() 로 넘긴 에러를 어떻게 처리하는지 githits 로 확인해 주세요</p>
<p class="gh-term-tool"><b>research</b>npm:express</p>
<p class="gh-term-out">How does Express handle errors passed to next()?</p>
<p class="gh-term-note">githits 3회 호출 →</p>
<p class="gh-term-agent">에이전트의 답은 원문 그대로 옮깁니다.</p>
<div class="gh-term-ask">
<p class="gh-term-ask__q"><span class="gh-term-ask__chip">방식</span>어느 쪽으로 할까요?</p>
<p class="gh-term-ask__opt is-picked">A. 고른 선택지 (Recommended)</p>
<p class="gh-term-ask__desc">선택지 설명 한 줄</p>
<p class="gh-term-ask__opt">B. 고르지 않은 선택지</p>
</div>
</GhTerminal>
<GhCallFlow title="GitHits 호출 흐름" :calls="[
  { time: '10:00', tool: 'research', target: 'express' },
  { time: '10:01', tool: 'grep', target: 'express lib/router', note: '결정적이었던 호출 하나에 key', key: true },
  { time: '10:01', tool: 'read', target: 'express lib/router/layer.js' },
]" />
</div>

<!--
GhTerminal과 GhCallFlow. 화면의 대화와 호출은 모양을 보이려는 예시이고 실제 세션이 아닙니다. 발표 덱의 사례 장에는 실제 세션 원문만 옮깁니다.
GhTerminal의 줄 클래스: gh-term-me(내 입력), gh-term-agent(에이전트), gh-term-tool(도구 호출, 첫 b가 도구 이름), gh-term-out(결과 한 줄), gh-term-note(흐린 줄), pre(코드), ul(목록), gh-term-ask(AskUserQuestion 선택 창, 고른 선택지는 is-picked).
-->

---
layout: two-cols
eyebrow: Code
icon: i-githits-terminal
layoutClass: grid-cols-[2fr_3fr]
---

# 코드 블록은 사이트의 코드 색을 씁니다

- 키워드는 핑크, 문자열은 금색
- 함수는 하늘색, 타입은 초록
- 셸 명령 이름은 도구 이름처럼 오렌지
- 줄 강조는 `{2-4}`, 클릭마다 `{2|4}`

::right::

```ts {2-4}
interface SearchHit {
  file: string
  line: number
  symbol?: string
}

// 같은 버전을 다시 읽도록 타깃에 버전을 붙입니다.
const target = 'pypi:fastapi@0.141.1' as const

export function isPinned(value: string): boolean {
  return /@\d/.test(value)
}
```

```bash
githits read pypi:fastapi@0.141.1 \
  fastapi/security/oauth2.py \
  --selector OAuth2PasswordBearer
```

---
eyebrow: Index
icon: i-githits-index
---

# 하나의 버전 인지형 오픈소스 인덱스

<div class="grid grid-cols-4 gap-4 mt-7">
<GhStat value="117.2B" label="코드 라인" />
<GhStat value="65.1K" label="저장소" />
<GhStat value="2.6M" label="문서 페이지" />
<GhStat value="57.8K" label="패키지" />
</div>

<h5 class="mt-9">Packages by registry</h5>

<div class="flex flex-wrap gap-2">
<GhPill>npm</GhPill><GhPill>PyPI</GhPill><GhPill>crates.io</GhPill><GhPill>Go</GhPill><GhPill>Maven</GhPill><GhPill>NuGet</GhPill><GhPill>RubyGems</GhPill><GhPill>Packagist</GhPill><GhPill>Hex</GhPill><GhPill>Swift</GhPill><GhPill>vcpkg</GhPill><GhPill>Zig</GhPill><GhPill>Pub</GhPill>
</div>

<!--
GhStat, GhPill, h5(회색 eyebrow).

출처
- 숫자와 레지스트리 목록: githits.com 첫 화면(https://githits.com/index.md), 2026-11-28 확인. 실시간으로 바뀌므로 발표 직전에 다시 확인합니다.
-->

---
eyebrow: Icons
---

# githits.com 아이콘

<div class="grid grid-cols-5 gap-x-6 gap-y-6 mt-8">
<div class="flex items-center gap-3"><span class="i-githits-tools text-[28px] text-gh-primary"></span><span class="gh-label">tools</span></div>
<div class="flex items-center gap-3"><span class="i-githits-code text-[28px] text-gh-primary"></span><span class="gh-label">code</span></div>
<div class="flex items-center gap-3"><span class="i-githits-documentation text-[28px] text-gh-primary"></span><span class="gh-label">documentation</span></div>
<div class="flex items-center gap-3"><span class="i-githits-package text-[28px] text-gh-primary"></span><span class="gh-label">package</span></div>
<div class="flex items-center gap-3"><span class="i-githits-example text-[28px] text-gh-primary"></span><span class="gh-label">example</span></div>
<div class="flex items-center gap-3"><span class="i-githits-terminal text-[28px] text-gh-primary"></span><span class="gh-label">terminal</span></div>
<div class="flex items-center gap-3"><span class="i-githits-versions text-[28px] text-gh-primary"></span><span class="gh-label">versions</span></div>
<div class="flex items-center gap-3"><span class="i-githits-docs text-[28px] text-gh-primary"></span><span class="gh-label">docs</span></div>
<div class="flex items-center gap-3"><span class="i-githits-graph text-[28px] text-gh-primary"></span><span class="gh-label">graph</span></div>
<div class="flex items-center gap-3"><span class="i-githits-security text-[28px] text-gh-primary"></span><span class="gh-label">security</span></div>
<div class="flex items-center gap-3"><span class="i-githits-changes text-[28px] text-gh-primary"></span><span class="gh-label">changes</span></div>
<div class="flex items-center gap-3"><span class="i-githits-index text-[28px] text-gh-primary"></span><span class="gh-label">index</span></div>
<div class="flex items-center gap-3"><span class="i-githits-started text-[28px] text-gh-primary"></span><span class="gh-label">started</span></div>
<div class="flex items-center gap-3"><span class="i-githits-api text-[28px] text-gh-primary"></span><span class="gh-label">api</span></div>
<div class="flex items-center gap-3"><span class="i-githits-arrow text-[28px] text-gh-primary"></span><span class="gh-label">arrow</span></div>
</div>

<!--
`i-githits-<이름>`. githits.com 홈페이지(2026-12-05 확인)의 인라인 SVG를 styles/icons.ts에 옮긴 것입니다.
GhCard의 `icon`, frontmatter의 `icon`, GhFlow의 화살표가 모두 이 아이콘을 씁니다.
-->

---
layout: section
number: 2
---

# 구성 요소

레이아웃 10개와 컴포넌트 13개로 장을 짭니다.

---
eyebrow: Who it's for
icon: i-githits-started
---

# 에이전트마다 필요한 오픈소스 맥락이 다릅니다

<div class="grid grid-cols-3 gap-3 mt-6">
<GhCard title="계획 에이전트" icon="i-githits-index">계획 전에 기존 해법과 의존성 제약을 확인합니다.</GhCard>
<GhCard title="설계 에이전트" icon="i-githits-graph">프로젝트 사이의 아키텍처 패턴과 구현 트레이드오프를 비교합니다.</GhCard>
<GhCard title="구현 에이전트" icon="i-githits-code">쓰는 버전의 확장 지점, 타입, 호출부를 살핍니다.</GhCard>
<GhCard title="디버깅 에이전트" icon="i-githits-terminal" accent="secondary">업스트림 호출부와 에러 핸들러를 따라가 원인을 가립니다.</GhCard>
<GhCard title="코드 리뷰 에이전트" icon="i-githits-changes" accent="secondary">API 사용과 동작 가정을 버전별 소스와 대조합니다.</GhCard>
<GhCard title="유지보수 에이전트" icon="i-githits-tools" accent="secondary">업그레이드 전에 체인지로그, 취약점, 소스를 확인합니다.</GhCard>
</div>

<!--
GhCard. 문구는 githits.com "Expand what your software factory can build" 카드를 옮겼습니다.
-->

---
layout: statement
eyebrow: Statement
---

# 에이전트에게 필요한 것은 더 많은 코드가 아니라 <mark>맞는 버전</mark>의 코드입니다

---
layout: fact
eyebrow: Lines of code indexed
---

# 117.2B

GitHits가 인덱싱한 오픈소스 코드 라인

<!--
출처
- githits.com 첫 화면: "GitHits indexes 117,175,859,714 lines of open-source code", 2026-11-28 확인.
-->

---
layout: quote
---

> Equip your agents to use open source right.

githits.com 첫 화면

---
eyebrow: Live
icon: i-githits-changes
---

# 표는 사이트의 인덱싱 현황 표와 같은 모양입니다

<GhPulse class="mt-2 text-gh-ink">Indexing now</GhPulse>

| Target | Stage | Progress |
| --- | --- | --- |
| `pytorch.org` | Crawling | 3,277 pages, 4m 15s |
| `opensearch.org` | Crawling | 7,984 pages, 2m 36s |
| `eisop.github.io` | Crawling | 7,068 pages, 1m 37s |

<!--
GhPulse와 Markdown 표. 값은 2026-11-28 githits.com 화면의 예시입니다.
-->

---
eyebrow: Illustration
icon: i-githits-versions
---

# 문제를 그린 일러스트 4종과 HUD 상자

<div class="grid grid-cols-4 gap-5 mt-4">
<figure><GhIllustration name="context-eclipse" /><figcaption class="gh-caption text-center">context-eclipse</figcaption></figure>
<figure><GhIllustration name="fragile-patterns" /><figcaption class="gh-caption text-center">fragile-patterns</figcaption></figure>
<figure><GhIllustration name="fragmented-torus" /><figcaption class="gh-caption text-center">fragmented-torus</figcaption></figure>
<figure><GhIllustration name="recursive-sink" /><figcaption class="gh-caption text-center">recursive-sink</figcaption></figure>
</div>

<div class="flex gap-3 mt-2">
<GhHud text="? 0 ? 0" /><GhHud text="! | ! | !" /><GhHud text="X X X  X" tone="secondary" />
</div>

---
layout: center
---

## 몇 분이면 에이전트에 연결됩니다

<GhCommand label="Terminal" command="npx githits@latest init" class="w-[440px] mx-auto text-left" />

<div class="flex flex-wrap justify-center gap-2 mt-7">
<GhPill solid>이 명령이 하는 일</GhPill>
<GhPill icon="i-githits-api">Claude connector</GhPill>
<GhPill icon="i-githits-api">Cursor plugin</GhPill>
<GhPill icon="i-githits-api">ChatGPT plugin</GhPill>
</div>

<!--
GhPill solid(CTA)는 한 장에 하나만 둡니다.
-->

---
layout: end
eyebrow: Thank you
---

# 감사합니다

<GhCommand command="npx githits@latest init" class="w-[400px]" />

githits.com
