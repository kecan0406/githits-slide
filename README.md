githits-slide
=============

GitHits를 바탕으로 한 발표 덱과, 그 덱에 쓰는 디자인 시스템입니다. [Slidev](https://sli.dev)로 만들고,
githits.com을 해체 분석해 색, 글꼴, 모티프를 옮겼습니다.

 -  *slides.md*: 발표 본편 "GitHits로 모범사례 리서치하기".
 -  *showcase.md*: 디자인 시스템 쇼케이스. 레이아웃과 컴포넌트를 한 번씩 모두 씁니다.


준비
----

Node 22.22 이상과 pnpm 10이 필요합니다.

~~~~ bash
git clone https://github.com/kecan0406/githits-slide.git
cd githits-slide
pnpm install
pnpm exec playwright install chromium   # PDF, PNG 내보내기용. pnpm이 설치 스크립트를 막아서 따로 받습니다
~~~~


자주 쓰는 명령
--------------

| 명령 | 하는 일 |
| --- | --- |
| `pnpm dev` | 발표 본편 개발 서버. 슬라이드 http://localhost:3030, 발표자 화면 `/presenter` |
| `pnpm showcase` | 쇼케이스 덱 개발 서버(http://localhost:3031) |
| `pnpm build` | 발표 본편을 정적 사이트로 빌드(*dist/*) |
| `pnpm export` | 발표 본편 PDF(*githits-slide.pdf*, 쪽별 모드). 일부만: `pnpm export --range 1-5` |
| `pnpm export:showcase` | 쇼케이스 PDF(*githits-showcase.pdf*) |
| `pnpm deploy:site` | 발표 본편을 빌드해 Tangled `site` 브랜치에 올림(아래 배포) |

PDF는 결과물이라 git에 올리지 않습니다.


구성
----

 -  *styles/tokens.ts*: 색, 글꼴, 크기 토큰의 원본. 다른 파일은 모두 여기서 값을 가져옵니다.
 -  *styles/*: 글꼴 번들(*index.ts*), 캔버스와 공통 클래스(*base.css*), Markdown 요소(*markdown.css*),
    코드(*code.css*).
 -  *uno.config.ts*: 토큰으로 `--gh-*` CSS 변수와 `text-gh-primary` 같은 UnoCSS 클래스를 만듭니다.
 -  *setup/shiki.ts*: 사이트 코드 색으로 만든 하이라이트 테마(githits-dark).
 -  *layouts/*: `cover`, `default`, `section`, `statement`, `fact`, `two-cols`, `two-cols-header`,
    `center`, `quote`, `end`.
 -  *components/*: `GhTool`, `GhCommand`, `GhStat`, `GhPill`, `GhCard`, `GhPulse`, `GhFlow`, `GhHud`,
    `GhIllustration`, `GhSphere`, `GhWordmark`.
 -  *slide-bottom.vue*: 본문 장 아래 공통 줄(워드마크, 발표 제목, 쪽 번호).
 -  *public/brand/*: 파비콘 아이콘, 일러스트 4종(GitHits 자산).


새 덱 시작
----------

*slides.md*의 headmatter(`theme: none`, `colorSchema: dark`, `favicon`, `htmlAttrs`)를 그대로 두고 내용만 바꿉니다.
다른 발표를 같은 레포에 더하려면 *slides.md*를 복사해 새 파일을 만들고 `pnpm exec slidev <파일>`로 띄웁니다.
레이아웃과 컴포넌트는 루트에 있으므로 어느 덱에서나 같게 보입니다.


배포
----

발표 본편은 [Tangled Sites](https://tangled.org/docs/sites/)로 https://kecan0406.tngl.sh/githits-kr-slide/ 에
올립니다. 레포 설정의 Sites에서 브랜치 `site`, 디렉터리 `/`, 타입 Sub-path로 두고, `tangled` 리모트를
더한 뒤 `pnpm deploy:site`를 실행합니다. 스크립트가 `--base /githits-kr-slide/`로 빌드해 결과물만 `site`
브랜치에 강제로 푸시합니다.

~~~~ bash
git remote add tangled git@tangled.org:kecan0406.tngl.sh/githits-kr-slide
pnpm deploy:site
~~~~
