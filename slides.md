---
theme: none
title: "GitHits로 모범사례 리서치하기"
info: |
  GitHits를 바탕으로 한 발표 덱입니다.
  레이아웃과 컴포넌트 예시는 showcase.md(pnpm showcase)에 있습니다.
colorSchema: dark
favicon: /brand/githits-icon.svg
htmlAttrs:
  lang: ko
drawings:
  persist: false
exportFilename: githits-slide
layout: cover
eyebrow: "VIMRC 2026 : CLI 특집"
---

# GitHits로 모범사례 리서치하기

---
{}
---

# 개발은 **기술적 의사결정**의 연속이다

- 이 라이브러리, 제대로 쓰고 있는게 맞나?
- 이런 상황에서도 이렇게 쓰는 게 맞나?
- 이 구조보다 더 이상적인 구조가 있지 않을까?

<p v-click class="mt-8 border-t border-gh-line pt-6 font-display font-semibold text-gh-ink text-[length:var(--gh-text-h2)]">셋 다 같은 질문: <mark>근거</mark>가 필요해</p>

---

# 웹 검색 도구의 문제점

##### 검색

- **반복적인 호출**
- **시간과 컨텍스트 소모 증가**

##### 결과

- **문서와 아티클 위주의 결과**
- **버전이 맞지 않는 문서로 수정**

---
layout: statement
eyebrow: 솔루션
---

# 에이전트를 오픈소스 생태계에 연결하는 <mark>인프라 계층</mark>, GitHits

---
eyebrow: GitHits
---

# GitHits란 무엇인가요?

<p class="gh-lead">소프트웨어 팩토리와 코딩 에이전트가 오픈소스 생태계를 바탕으로 개발하도록 돕는 인프라</p>

<div class="mt-6 grid grid-cols-2 gap-x-10 gap-y-5">
  <div class="col-span-2 flex items-start gap-4 border-l-2 border-gh-primary pl-4">
    <span class="inline-flex rounded-[var(--gh-radius-card)] bg-gh-primary/15 p-2 text-[20px] text-gh-primary"><span class="i-githits-example" /></span>
    <div><div class="font-semibold text-gh-ink text-[length:var(--gh-text-h3)]"><mark>기존 솔루션 찾기</mark></div><div class="mt-1 text-gh-muted text-[length:var(--gh-text-body)] [text-wrap:balance]">바탕으로 삼을 프로젝트, 접근 방식, 구현 검색</div></div>
  </div>
  <div class="flex items-start gap-4 pl-[18px]">
    <span class="inline-flex rounded-[var(--gh-radius-card)] bg-gh-panel p-2 text-[20px] text-gh-dim"><span class="i-githits-code" /></span>
    <div><div class="font-semibold text-gh-ink text-[length:var(--gh-text-h3)]">소프트웨어 동작 이해</div><div class="mt-1 text-gh-muted text-[length:var(--gh-text-body)] [text-wrap:balance]">소스 코드, 아키텍처, 문서 탐색</div></div>
  </div>
  <div class="flex items-start gap-4">
    <span class="inline-flex rounded-[var(--gh-radius-card)] bg-gh-panel p-2 text-[20px] text-gh-dim"><span class="i-githits-package" /></span>
    <div><div class="font-semibold text-gh-ink text-[length:var(--gh-text-h3)]">구성 요소 평가</div><div class="mt-1 text-gh-muted text-[length:var(--gh-text-body)] [text-wrap:balance]">기능, 릴리스, 라이선스, 보안 비교</div></div>
  </div>
  <div class="flex items-start gap-4 pl-[18px]">
    <span class="inline-flex rounded-[var(--gh-radius-card)] bg-gh-panel p-2 text-[20px] text-gh-dim"><span class="i-githits-tools" /></span>
    <div><div class="font-semibold text-gh-ink text-[length:var(--gh-text-h3)]">만들고 통합하기</div><div class="mt-1 text-gh-muted text-[length:var(--gh-text-body)] [text-wrap:balance]">계획부터 코드 리뷰까지 다른 프로젝트 방식 적용</div></div>
  </div>
  <div class="flex items-start gap-4">
    <span class="inline-flex rounded-[var(--gh-radius-card)] bg-gh-panel p-2 text-[20px] text-gh-dim"><span class="i-githits-changes" /></span>
    <div><div class="font-semibold text-gh-ink text-[length:var(--gh-text-h3)]">디버깅과 유지보수</div><div class="mt-1 text-gh-muted text-[length:var(--gh-text-body)] [text-wrap:balance]">동작 조사, 변경 추적, 업그레이드 준비</div></div>
  </div>
</div>

---
eyebrow: GitHits
---

# GitHits의 에이전트 도구

<div class="mt-6 grid grid-cols-[1.55fr_1fr] gap-3">
  <section class="rounded-[var(--gh-radius-box)] bg-gh-panel-soft px-6 py-5">
    <div class="flex items-baseline gap-2.5"><span class="font-display font-semibold text-gh-ink text-[length:var(--gh-text-h3)]">Deterministic</span><span class="gh-caption">결정론적</span></div>
    <div class="mt-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-3.5">
      <span class="i-githits-index mt-1 text-[20px] text-gh-dim" /><div><div class="flex flex-wrap items-baseline gap-x-2"><span class="font-semibold text-gh-ink text-[length:var(--gh-text-body)]">Target resolution</span><code>resolve_target</code></div><div class="text-gh-muted text-[length:var(--gh-text-body)] leading-snug [text-wrap:balance]">의존성 이름으로 패키지, 저장소, 문서 대상 식별</div></div>
      <span class="i-githits-code mt-1 text-[20px] text-gh-dim" /><div><div class="flex flex-wrap items-baseline gap-x-2"><span class="font-semibold text-gh-ink text-[length:var(--gh-text-body)]">Code</span><span class="text-gh-dim"><code>search</code>, <code>grep</code>, <code>list</code>, <code>read</code></span></div><div class="text-gh-muted text-[length:var(--gh-text-body)] leading-snug [text-wrap:balance]">패키지 버전, 저장소 ref 단위의 소스 검색과 열람</div></div>
      <span class="i-githits-documentation mt-1 text-[20px] text-gh-dim" /><div><div class="flex flex-wrap items-baseline gap-x-2"><span class="font-semibold text-gh-ink text-[length:var(--gh-text-body)]">Documentation</span><span class="text-gh-dim"><code>search</code>, <code>list</code>, <code>read</code></span></div><div class="text-gh-muted text-[length:var(--gh-text-body)] leading-snug [text-wrap:balance]">호스팅된 문서와 저장소 문서의 검색과 열람</div></div>
      <span class="i-githits-package mt-1 text-[20px] text-gh-dim" /><div><div class="flex flex-wrap items-baseline gap-x-2"><span class="font-semibold text-gh-ink text-[length:var(--gh-text-body)]">Package Intelligence</span><code>pkg_*</code></div><div class="text-gh-muted text-[length:var(--gh-text-body)] leading-snug [text-wrap:balance]">메타데이터, 라이선스, 취약점, 의존성, 업그레이드 확인</div></div>
    </div>
  </section>
  <section class="flex flex-col rounded-[var(--gh-radius-box)] border border-gh-primary/45 bg-gh-primary/8 px-6 py-5">
    <div class="flex items-baseline gap-2.5"><span class="font-display font-semibold text-gh-ink text-[length:var(--gh-text-h3)]">Agentic</span><span class="gh-caption">에이전틱</span></div>
    <div class="mt-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-3.5">
      <span class="i-githits-example mt-1 text-[20px] text-gh-primary" /><div><div class="flex flex-wrap items-baseline gap-x-2"><span class="font-semibold text-gh-ink text-[length:var(--gh-text-body)]">Example</span><code>get_example</code></div><div class="text-gh-muted text-[length:var(--gh-text-body)] leading-snug [text-wrap:balance]">다른 오픈소스 프로젝트 기반 구현 예제 생성</div></div>
      <span class="i-githits-tools mt-1 text-[20px] text-gh-primary" /><div><div class="flex flex-wrap items-baseline gap-x-2"><span class="font-semibold text-gh-ink text-[length:var(--gh-text-body)]">Research</span><code>research</code></div><div class="text-gh-muted text-[length:var(--gh-text-body)] leading-snug [text-wrap:balance]">의존성 질문에 출처가 달린 답변</div></div>
    </div>
    <div class="mt-auto flex items-center gap-2 pt-4"><span class="gh-caption mr-1">연결</span><GhPill>MCP</GhPill><GhPill>CLI</GhPill><GhPill>API</GhPill></div>
  </section>
</div>

---
layout: section
number: 1
---

# GitHits 활용 사례
- 어드민 권한(RBAC) 구조 표준화
- ttheme: TUI 마우스 호버 피드백 구현
- 스마트 TV: webOS 루팅

---
eyebrow: 사례 1 - 리서치
---

# 어드민 권한(RBAC) 구조 표준화

<div class="mt-3 grid grid-cols-[1fr_320px] gap-4">
<GhTerminal title="claude ~/tusa">
<p class="gh-term-me">프로덕션에 올리기전에 어드민 권한 … 권한관리 시스템을 잘 갖추고자 모범사례 githits 로 리서치해서 구조를 개선하도록 합시다. … 복잡하지 않고 심플해야 합니다.</p>
<p class="gh-term-note">githits 9회 호출 →</p>
<p class="gh-term-agent">정리하면 이렇습니다.</p>
<ul>
<li>권한 목록은 다섯 곳 모두 코드에 있습니다.</li>
<li>역할표를 DB 에 두는 곳은 고객이 역할을 직접 만드는 다중 고객 제품뿐입니다.</li>
<li>최상위 역할은 데이터가 아니라 규칙으로 처리합니다.</li>
<li>자기에게 없는 권한은 남에게 줄 수 없습니다.</li>
</ul>
</GhTerminal>
<GhCallFlow title="GitHits 호출 흐름" :calls="[
  { time: '16:25', tool: 'research', target: 'Kubernetes' },
  { time: '16:25', tool: 'research', target: 'Better Auth' },
  { time: '16:25', tool: 'research', target: 'Ghost' },
  { time: '16:28', tool: 'read', target: 'Ghost permissions-data.ts', note: '“No migration is needed.”', key: true },
  { time: '16:28', tool: 'read', target: 'Ghost role.js' },
  { time: '16:28', tool: 'research', target: 'Strapi' },
  { time: '16:28', tool: 'read', target: 'Ghost can-this.js' },
  { time: '16:30', tool: 'research', target: 'Documenso' },
  { time: '16:31', tool: 'read', target: 'Strapi ceiling-requester.ts' },
]" />
</div>

---
eyebrow: 사례 1 - 결정과 결과
---

# 어드민 권한(RBAC) 구조 표준화

<div class="mt-3 grid grid-cols-[1fr_360px] gap-4">
<GhTerminal title="claude ~/tusa">
<p class="gh-term-tool"><b>AskUserQuestion</b></p>
<div class="gh-term-ask">
<p class="gh-term-ask__q"><span class="gh-term-ask__chip">역할 정의</span>관리자 권한 구조를 어느 쪽으로 바꿀까요?</p>
<p class="gh-term-ask__opt is-picked">A. 역할을 코드에서 정하기 (Recommended)</p>
<p class="gh-term-ask__desc">역할 테이블 3개를 지우고 admins.role 한 칸만 남깁니다.</p>
<p class="gh-term-ask__opt">B. DB 역할 유지 + 규칙 보강</p>
</div>
<p class="gh-term-agent">관리자 권한 구조를 A안대로 바꿨습니다. 역할과 역할별 권한은 이제 코드 한 파일에 있고, DB 에는 관리자마다 역할 하나만 저장됩니다.</p>
<ul>
<li>가드: 다섯 갈래였던 함수를 requireStaff(권한?) 하나로 합쳤습니다.</li>
</ul>
</GhTerminal>
<div class="flex flex-col gap-5 text-[length:var(--gh-text-body)] leading-snug">
  <div>
    <div class="text-gh-dim line-through decoration-gh-dim">권한표가 코드와 어긋남</div>
    <div class="my-1.5 flex items-center gap-2 text-[length:var(--gh-text-small)]"><span class="i-githits-arrow rotate-90 text-gh-primary" /><GhPill>Ghost</GhPill></div>
    <div class="text-gh-ink"><mark>권한표를 코드 한 파일로</mark></div>
  </div>
  <div>
    <div class="text-gh-dim line-through decoration-gh-dim">권한 상승 가능</div>
    <div class="my-1.5 flex items-center gap-2 text-[length:var(--gh-text-small)]"><span class="i-githits-arrow rotate-90 text-gh-dim" /><GhPill>Kubernetes</GhPill><GhPill>Strapi</GhPill></div>
    <div class="text-gh-ink">권한 상승 방지</div>
  </div>
</div>
</div>

---
eyebrow: 사례 1 - 화면
---

# 어드민 권한(RBAC) 구조 표준화

<div class="mt-5 flex justify-center">
<img src="/cases/rbac.png" alt="튜링의 사과 관리자 화면의 역할별 권한 표" class="h-[360px] w-auto rounded-[var(--gh-radius-card)] border border-gh-line" />
</div>

---
eyebrow: 사례 2 - 리서치
---

# ttheme: TUI 마우스 호버 피드백 구현

<div class="mt-3 grid grid-cols-[1fr_320px] gap-4">
<GhTerminal title="claude ~/ttheme">
<p class="gh-term-me">ttheme TUI 관련해서 마우스 호버 피드백과 같이 UX를 개선하고자 합니다. 이에대해 githits 를 통하여 TUI의 피드백에 대해서 모범사례를 파악해 TUI의 UX를 개선할 수 있도록 해주세요.</p>
<p class="gh-term-tool"><b>research</b>github:textualize/textual</p>
<p class="gh-term-out">Screen._handle_mouse_move normally hit-tests the event coordinates with get_hover_widgets_at … Screen updates the app’s mouse-over/hover state</p>
<p class="gh-term-tool"><b>get_example</b>only redraw when hovered element changes</p>
<p class="gh-term-out">if (next === hovered) return; // Motion within the same zone writes no bytes.</p>
<p class="gh-term-note">githits 67회 호출 →</p>
</GhTerminal>
<GhCallFlow title="GitHits 호출 흐름" :calls="[
  { time: '17:48', tool: 'research', target: 'Textual' },
  { time: '17:48', tool: 'research', target: 'Bubble Tea' },
  { time: '17:48', tool: 'get_example', target: '호버 영역' },
  { time: '17:53', tool: 'read', target: 'OpenTUI renderer.ts', note: '“Recheck hover state … after every rendered frame.”', key: true },
  { time: '17:53', tool: 'read', target: 'Crush filter.go' },
  { time: '17:53', tool: 'grep', target: 'Textual _option_list.py' },
  { time: '17:56', tool: 'grep', target: 'kitty, Ghostty' },
  { time: '17:56', tool: 'read', target: 'opencode dialog-select.tsx' },
  { time: '18:03', tool: 'grep', target: 'Textual linux_driver.py' },
  { target: '… grep 34, read 21, search 7' },
]" />
</div>

---
eyebrow: 사례 2 - 결정과 결과
---

# ttheme: TUI 마우스 호버 피드백 구현

<div class="mt-3 grid grid-cols-[1fr_360px] gap-4">
<GhTerminal title="claude ~/ttheme">
<p class="gh-term-agent">호버 피드백의 1차 구현을 끝냈고, 직접 만져 볼 샌드박스 창을 Preview 화면으로 열어 뒀어요.</p>
<p class="gh-term-agent">반영한 모범사례</p>
<ul>
<li>1 → 바뀔 때만 그리기: … ttheme은 같은 영역 안의 움직임이면 다시 그리지 않아요.</li>
<li>2 → 그린 뒤 다시 판정: 목록이 움직이면 포인터 아래 대상이 바뀌어서 프레임마다 다시 판정해요(OpenTUI renderer.ts:4143, Textual app.py:3195). 휠로 스크롤해도 호버가 따라와요.</li>
<li>… 7가지</li>
</ul>
<p class="gh-term-me">잘되네요</p>
</GhTerminal>
<div class="flex flex-col gap-5 text-[length:var(--gh-text-body)] leading-snug">
  <div>
    <div class="text-gh-dim line-through decoration-gh-dim">포인터 이동마다 리렌더</div>
    <div class="my-1.5 flex flex-wrap items-center gap-2 text-[length:var(--gh-text-small)]"><span class="i-githits-arrow rotate-90 text-gh-dim" /><GhPill>Textual</GhPill><GhPill>Crush</GhPill></div>
    <div class="text-gh-ink">호버 대상이 바뀔 때만 리렌더</div>
  </div>
  <div>
    <div class="text-gh-dim line-through decoration-gh-dim">스크롤 뒤 낡은 호버 상태</div>
    <div class="my-1.5 flex flex-wrap items-center gap-2 text-[length:var(--gh-text-small)]"><span class="i-githits-arrow rotate-90 text-gh-primary" /><GhPill>OpenTUI</GhPill><GhPill>Textual</GhPill></div>
    <div class="text-gh-ink"><mark>렌더 후 히트 테스트</mark></div>
  </div>
</div>
</div>

---
eyebrow: 사례 2 - 화면
---

# ttheme: TUI 마우스 호버 피드백 구현

<div class="mt-5 flex justify-center">
<img src="/cases/ttheme.gif" alt="ttheme에서 마우스를 올린 칸에 호버 표시가 따라가는 화면 녹화" class="h-[360px] w-auto rounded-[var(--gh-radius-card)]" />
</div>

---
eyebrow: 사례 3 - 리서치
---

# 스마트 TV: webOS 루팅

<div class="mt-3 grid grid-cols-[1fr_320px] gap-4">
<GhTerminal title="claude ~">
<p class="gh-term-me">지금 이 네트워크에 연결된 LGOLED55CXCNA 에 대해서 불편한 사항이 몇가지 있습니다. 스마트 TV OS가 너무 구린데 좋은 방안 githits 리서치를 통해 좋은 오픈소스 솔루션을 찾아주세요</p>
<p class="gh-term-tool"><b>research</b>github:webosbrew/webos-homebrew-channel</p>
<p class="gh-term-out">The available evidence does not establish which exploits currently root a 2020 CX OLED on webOS 5.x …</p>
<p class="gh-term-tool"><b>Bash</b>bscpylgtv get_software_info</p>
<p class="gh-term-out">'major_ver': '04', 'minor_ver': '64.00'</p>
<p class="gh-term-agent">지금 이 TV는 루팅이 가능한 상태이고, 루팅 후 Homebrew Channel을 올리는 것이 가장 좋은 해법입니다.</p>
</GhTerminal>
<GhCallFlow title="GitHits 호출 흐름" :calls="[
  { time: '14:16', tool: 'research', target: 'homebrew-channel' },
  { time: '14:16', tool: 'research', target: 'dejavuln, youtube-webos' },
  { time: '14:17', tool: 'search resolve_target', target: '루팅 도구' },
  { time: '14:18', tool: 'read', target: 'autoroot README ×2' },
  { time: '14:19', tool: 'read', target: 'webosbrew 루팅 문서 ×3' },
  { time: '14:21', tool: 'grep', target: 'caniroot W20O_AFABATAA', note: '모델별 익스플로잇 표', key: true },
  { time: '14:21', tool: 'read', target: 'caniroot exploits.gen.js' },
  { time: '14:21', tool: 'read', target: 'slopbro README' },
]" />
</div>

---
eyebrow: 사례 3 - 결정과 결과
---

# 스마트 TV: webOS 루팅

<div class="mt-3 grid grid-cols-[1fr_360px] gap-4">
<GhTerminal title="claude ~">
<p class="gh-term-me">SlopBro가 좋은 선택일까요?</p>
<p class="gh-term-agent">네, 좋은 선택이고 사실상 유일한 선택입니다. 이 TV 펌웨어(04.64.00)에서는 다른 소프트웨어 루팅 방법이 전부 막혀 있습니다.</p>
<p class="gh-term-me">네 동의합니다. 성공확률을 높이기 위해 먼저 검토 후 작업 착수해주세요</p>
<p class="gh-term-tool"><b>Bash</b></p>
<p class="gh-term-out">org.webosbrew.hbchannel | Homebrew Channel | 0.7.3</p>
<p class="gh-term-agent">루팅 성공입니다. 재부팅 후 TV에 Homebrew Channel 0.7.3이 설치된 것을 맥에서 확인했습니다.</p>
</GhTerminal>
<div class="flex flex-col gap-5 text-[length:var(--gh-text-body)] leading-snug">
  <div>
    <div class="text-gh-dim line-through decoration-gh-dim">RootMyTV, crashd, DejaVuln, faultmanager</div>
    <div class="my-1.5 flex flex-wrap items-center gap-2 text-[length:var(--gh-text-small)]"><span class="i-githits-arrow rotate-90 text-gh-primary" /><GhPill>caniroot</GhPill></div>
    <div class="text-gh-ink"><mark>SlopBro로 루팅</mark></div>
  </div>
  <div>
    <div class="text-gh-dim line-through decoration-gh-dim">공식 스토어 앱만</div>
    <div class="my-1.5 flex flex-wrap items-center gap-2 text-[length:var(--gh-text-small)]"><span class="i-githits-arrow rotate-90 text-gh-dim" /><GhPill>slopbro README</GhPill></div>
    <div class="text-gh-ink">Homebrew Channel로 사이드로딩</div>
  </div>
</div>
</div>

---
eyebrow: 사례 3 - 화면
---

# 스마트 TV: webOS 루팅

<div class="mt-5 flex justify-center">
<img src="/cases/tv.png" alt="Mac의 TV 제어 앱에서 TV 리모컨 화면" class="h-[360px] w-auto" />
</div>

---
eyebrow: GitHits
---

# GitHits 활용 사례 요약

| 사례 | 질문 | 쓴 도구 |
| --- | --- | --- |
| 튜링의 사과 | 어드민 권한 구조를 어떻게 단순하게 | `research`, `read` |
| ttheme | 다른 TUI는 호버를 어떤 구조로 | `research`, `get_example`, `search`, `grep`, `read` |
| 스마트 TV | 이 펌웨어에 통하는 루팅 방법은 | `research`, `search`, `resolve_target`, `grep`, `read` |

큰 질문은 `research`, 막히거나 확인이 필요하면 <mark>원본 코드와 데이터</mark> 직접 열람

---
eyebrow: GitHits
---

# 그 밖의 GitHits의 도구(tool)

<div class="mt-4 grid grid-cols-[1.45fr_1fr] gap-8">
  <div>
    <div class="flex items-center gap-2 text-gh-ink"><span class="i-githits-package text-[20px] text-gh-primary" /><span class="font-display font-semibold text-[length:var(--gh-text-h3)]">Package Intelligence</span></div>
    <div class="mt-3 grid grid-cols-[auto_1fr] gap-x-5 gap-y-3 text-[length:var(--gh-text-body)]">
      <code>pkg_info</code><span class="text-gh-muted">패키지 상태, 도입 현황, 라이선스 확인</span>
      <code>pkg_vulns</code><span class="text-gh-muted">알려진 취약점과 영향받는 버전 확인</span>
      <code>pkg_deps</code><span class="text-gh-muted">직접 의존성과 전이 의존성 점검</span>
      <code>pkg_changelog</code><span class="text-gh-muted">릴리스 노트와 변경 이력 읽기</span>
      <code>pkg_upgrade_review</code><span class="text-gh-muted">업그레이드 전에 보안과 의존성 변경 확인</span>
    </div>
  </div>
  <div>
    <div class="flex items-center gap-2 text-gh-ink"><span class="i-githits-code text-[20px] text-gh-primary" /><span class="font-display font-semibold text-[length:var(--gh-text-h3)]">Code</span></div>
    <div class="mt-3 grid grid-cols-[auto_1fr] gap-x-5 gap-y-3 text-[length:var(--gh-text-body)]">
      <code>code_diff</code><span class="text-gh-muted [text-wrap:balance]">버전이나 ref 사이의 코드 변경 비교</span>
    </div>
  </div>
</div>
<div class="mt-7 flex flex-wrap items-baseline gap-x-7 gap-y-2 rounded-[var(--gh-radius-box)] bg-gh-panel-soft px-6 py-4 text-[length:var(--gh-text-body)]">
  <div class="flex items-baseline gap-2.5 text-gh-ink"><span class="i-githits-security self-center text-[20px] text-gh-primary" /><span class="font-display font-semibold text-[length:var(--gh-text-h3)]">Scan</span><code>githits-scan</code><span class="gh-caption">Alpha, 별도 CLI</span></div>
  <span><code>sbom</code> <span class="text-gh-muted">SBOM 생성</span></span>
  <span><code>audit</code> <span class="text-gh-muted">의존성 감사</span></span>
  <span><code>license</code> <span class="text-gh-muted">라이선스 점검</span></span>
</div>

---
layout: full
---

<div class="flex h-full items-center justify-center gap-4">
<img src="/thanks/githits-email.png" alt="GitHits CEO 잭 티모넨의 메일" class="h-[392px] w-auto rounded-[var(--gh-radius-card)]" />
<img src="/thanks/githits-dm.png" alt="GitHits 네이선 버그와 나눈 X 메시지" class="h-[392px] w-auto rounded-[var(--gh-radius-card)]" />
</div>

---
layout: full
---

<div class="flex h-full items-center">
<div class="grid w-full grid-cols-4 gap-4">
<div class="flex flex-col rounded-[var(--gh-radius-card)] bg-gh-panel-soft p-4"><img src="/videos/Q7DaO1QWFho.svg" alt="SF Tech Week 영상 QR, youtu.be/Q7DaO1QWFho" class="w-full rounded-[4px]" /><div class="mt-3 font-display font-semibold leading-tight text-gh-ink text-[length:var(--gh-text-h3)]">SF Tech Week</div><div class="mt-1 text-gh-muted text-[15px] leading-snug [text-wrap:balance]">에이전트와 소프트웨어 팩토리를 위한 코드 탐색</div></div>
<div class="flex flex-col rounded-[var(--gh-radius-card)] bg-gh-panel-soft p-4"><img src="/videos/CbYe0POF3OE.svg" alt="Softlandia 웨비나 영상 QR, youtu.be/CbYe0POF3OE" class="w-full rounded-[4px]" /><div class="mt-3 font-display font-semibold leading-tight text-gh-ink text-[length:var(--gh-text-h3)]">Softlandia 웨비나</div><div class="mt-1 text-gh-muted text-[15px] leading-snug [text-wrap:balance]">AI 네이티브 제품 팀을 위한 AI 소프트웨어 팩토리</div></div>
<div class="flex flex-col rounded-[var(--gh-radius-card)] bg-gh-panel-soft p-4"><img src="/videos/R9tdv6nWqjY.svg" alt="Super Demo Day 영상 QR, youtu.be/R9tdv6nWqjY" class="w-full rounded-[4px]" /><div class="mt-3 font-display font-semibold leading-tight text-gh-ink text-[length:var(--gh-text-h3)]">Super Demo Day</div><div class="mt-1 text-gh-muted text-[15px] leading-snug [text-wrap:balance]">GitHits 데모: 에이전트를 위한 코드 탐색 인프라</div></div>
<div class="flex flex-col rounded-[var(--gh-radius-card)] bg-gh-panel-soft p-4"><img src="/videos/X-PZjcVBrPc.svg" alt="The Index 영상 QR, youtu.be/X-PZjcVBrPc" class="w-full rounded-[4px]" /><div class="mt-3 font-display font-semibold leading-tight text-gh-ink text-[length:var(--gh-text-h3)]">The Index</div><div class="mt-1 text-gh-muted text-[15px] leading-snug [text-wrap:balance]">GitHits, 파이썬 패키지가 화성에 간 이야기와 AI 에이전트에 주는 의미</div></div>
</div>
</div>

---
layout: end
---

# Q&A
