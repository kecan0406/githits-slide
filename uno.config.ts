import { defineConfig, presetIcons } from 'unocss'
import { githitsIcons } from './styles/icons'
import { colorUtilities, cssVariables, font } from './styles/tokens'

// Slidev가 이미 같은 이름(@unocss/preset-icons)의 프리셋을 넣어 두는데, 이름이 같으면 뒤의 것이 버려져
// `i-githits-*`가 만들어지지 않습니다. 이름을 바꿔 둘 다 살립니다.
const githitsIconPreset = presetIcons({
  collections: { githits: githitsIcons },
  scale: 1.2,
  extraProperties: { 'display': 'inline-block', 'vertical-align': 'middle' },
})
githitsIconPreset.name = 'githits-icons'

/**
 * Slidev 기본 UnoCSS 설정(presetWind3, attributify, icons)에 합쳐집니다.
 * 색과 글꼴은 styles/tokens.ts에서만, 아이콘은 githits.com 아이콘(styles/icons.ts)을 `i-githits-*`로 씁니다.
 */
export default defineConfig({
  presets: [githitsIconPreset],
  theme: {
    colors: {
      gh: colorUtilities,
    },
    fontFamily: {
      display: font.display.join(', '),
      sans: font.sans.join(', '),
      mono: font.mono.join(', '),
    },
  },
  preflights: [
    { getCSS: () => cssVariables() },
  ],
  shortcuts: {
    // 슬라이드 본문(Markdown)에서 바로 쓰는 글자 스타일
    'gh-eyebrow': 'font-sans text-[12px] font-500 uppercase tracking-[0.14em] leading-[1.4] text-gh-primary',
    'gh-label': 'font-mono text-[12px] font-500 uppercase tracking-[0.08em] leading-[1.4] text-gh-ink',
    'gh-lead': 'text-[20px] leading-[1.6] text-gh-muted',
    'gh-caption': 'text-[13px] leading-[1.5] text-gh-dim',
  },
})
