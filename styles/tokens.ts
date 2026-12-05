/**
 * GitHits 슬라이드 디자인 토큰. 색, 글꼴, 크기 값의 원본은 이 파일 하나입니다.
 *
 * 값은 githits.com의 `:root` 변수(2026-11-28 확인)를 그대로 옮겼고, 슬라이드에만 필요한
 * 크기(글자 크기, 여백)는 Slidev 기본 캔버스(980 x 551)에 맞춰 새로 정했습니다.
 *
 * 읽는 곳
 * - uno.config.ts: `--gh-*` CSS 변수(preflight)와 `text-gh-primary` 같은 유틸리티 색
 * - setup/shiki.ts: 코드 하이라이트 테마
 */

/**
 * 사이트 `--color-*` 변수와 같은 값입니다. 사이트는 다크 테마 하나뿐입니다.
 * 슬라이드에서 쓰는 것만 옮겼습니다.
 */
export const color = {
  /** 캔버스. 사이트 `--color-bg` */
  bg: '#13161a',
  /** 한 단 올라온 면. `--color-panel` */
  panel: '#21262d',
  /** 카드, 지표, 코드 블록, 명령어 상자. `--color-panel-soft` */
  panelSoft: '#1b2028',
  /** 구분선, 테두리. `--color-line` */
  line: '#2a303a',
  /** 제목, 강조 글자. `--color-ink` */
  ink: '#ffffff',
  /** 본문 글자. `--color-muted` */
  muted: '#d5d9df',
  /** 캡션, 메타 정보. `--color-dim` */
  dim: '#abb2bf',
  /** 브랜드 핑크. eyebrow, 제목 아이콘, CTA, 펄스 점. `--color-primary` */
  primary: '#ff4fae',
  /** 브랜드 오렌지. 도구 이름(모노), 번호 목록. `--color-secondary` */
  secondary: '#ff872f',
  /** 도구 이름 아래 가는 선. `--color-secondary-700` */
  secondary700: '#7c4822',
} as const

/** 사이트 `--gh-code-*` 변수. 바탕과 기본 글자색만 슬라이드용으로 정했습니다. */
export const code = {
  background: color.panelSoft,
  foreground: color.muted,
  comment: '#8fa7a0',
  punctuation: '#b7c0d1',
  keyword: color.primary,
  string: '#f6c177',
  function: '#7dcfff',
  type: '#9ece6a',
  literal: '#c4a7e7',
  deleted: '#ff8f8f',
  inserted: '#a6e3a1',
} as const

/**
 * 사이트 글꼴(Lexend, Onest, JetBrains Mono)에는 한글이 없어 Pretendard가 한글을 맡습니다.
 * 라틴 글자는 앞의 글꼴로, 한글은 Pretendard로 그려집니다.
 */
export const font = {
  display: ['"Lexend Variable"', '"Pretendard Variable"', '"Onest Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
  sans: ['"Onest Variable"', '"Pretendard Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
  mono: ['"JetBrains Mono Variable"', '"Pretendard Variable"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
} as const

/** 캔버스(980px) 기준 픽셀 크기입니다. 발표 화면에서는 캔버스째 확대됩니다. */
export const size = {
  /** 표지 제목 */
  hero: '54px',
  /** 섹션, 문장(statement) 제목 */
  display: '44px',
  /** 본문 장 제목 */
  h1: '34px',
  h2: '24px',
  h3: '19px',
  /** 부제, 리드 문단 */
  lead: '20px',
  body: '18px',
  small: '15px',
  /** eyebrow, 표 머리, 라벨 */
  micro: '12px',
  code: '14px',
  /** fact 장의 큰 숫자 */
  fact: '112px',
  /** 지표 카드 숫자 */
  stat: '38px',
} as const

export const space = {
  /** 슬라이드 좌우 여백. 제목 왼쪽에 매달리는 아이콘이 이 안에 들어갑니다. */
  padX: '56px',
  padY: '44px',
} as const

export const radius = {
  sm: '4px',
  card: '8px',
  box: '12px',
  pill: '999px',
} as const

export const shadow = {
  /** CTA 알약에 번지는 핑크 빛. 사이트 `.home-btn-solid` */
  cta: '0 0 36px #ff4fae38',
} as const

/** 워드마크 "Hits"와 파비콘의 그라데이션 방향과 같습니다. */
export const gradient = {
  brand: `linear-gradient(90deg, ${color.primary} 0%, ${color.secondary} 100%)`,
  /** 지표 카드 왼쪽 위에 깔리는 옅은 핑크 */
  tint: 'linear-gradient(160deg, rgb(255 79 174 / 0.1), transparent 55%)',
} as const

/** `panelSoft` → `panel-soft`, `secondary700` → `secondary-700`. `h1`처럼 한 글자 뒤 숫자는 붙여 둡니다. */
function kebab(name: string): string {
  return name
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .replace(/([a-z]{2,})(\d+)$/, '$1-$2')
    .toLowerCase()
}

/**
 * UnoCSS 색 이름표. `bg-gh-panel-soft`, `text-gh-secondary-700`, `bg-gh-primary/15`처럼 씁니다.
 * UnoCSS는 `secondary-700`의 700을 단계로 읽으므로 같은 계열은 DEFAULT를 가진 묶음으로 둡니다.
 */
export const colorUtilities = {
  bg: color.bg,
  panel: {
    DEFAULT: color.panel,
    soft: color.panelSoft,
  },
  line: color.line,
  ink: color.ink,
  muted: color.muted,
  dim: color.dim,
  primary: color.primary,
  secondary: {
    DEFAULT: color.secondary,
    700: color.secondary700,
  },
} as const

/** 토큰을 `--gh-*` CSS 변수 선언으로 바꿉니다. uno.config.ts의 preflight가 씁니다. */
export function cssVariables(): string {
  const groups: Array<[string, Record<string, string | readonly string[]>]> = [
    ['', color],
    ['code-', code],
    ['font-', font],
    ['text-', size],
    ['', space],
    ['radius-', radius],
    ['shadow-', shadow],
    ['gradient-', gradient],
  ]
  const lines = groups.flatMap(([prefix, values]) =>
    Object.entries(values).map(([key, value]) =>
      `  --gh-${prefix}${kebab(key)}: ${Array.isArray(value) ? value.join(', ') : value};`),
  )
  return `:root {\n${lines.join('\n')}\n}\n`
}
