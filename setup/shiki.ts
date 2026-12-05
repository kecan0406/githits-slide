import { code, color } from '../styles/tokens'

/**
 * githits.com 코드 색(`--gh-code-*`)을 옮긴 Shiki 테마입니다.
 * 셸 명령 이름은 사이트의 도구 이름처럼 오렌지로 칠합니다.
 *
 * `@slidev/types`의 defineShikiSetup은 값을 그대로 돌려주는 함수라 가져오지 않습니다
 * (pnpm에서는 루트에서 그 패키지를 찾을 수 없습니다).
 */
const githitsDark = {
  name: 'githits-dark',
  type: 'dark',
  colors: {
    'editor.background': code.background,
    'editor.foreground': code.foreground,
  },
  tokenColors: [
    {
      settings: { foreground: code.foreground, background: code.background },
    },
    {
      scope: ['comment', 'punctuation.definition.comment', 'string.comment'],
      settings: { foreground: code.comment, fontStyle: 'italic' },
    },
    {
      scope: [
        'keyword',
        'storage',
        'storage.type',
        'storage.modifier',
        'keyword.control',
        'keyword.operator.new',
        'keyword.operator.expression',
        'keyword.operator.word',
        'variable.language',
        'entity.name.tag',
      ],
      settings: { foreground: code.keyword },
    },
    {
      scope: [
        'string',
        'string.quoted',
        'string.template',
        'string.unquoted',
        'punctuation.definition.string',
        'markup.inline.raw',
      ],
      settings: { foreground: code.string },
    },
    {
      scope: [
        'entity.name.function',
        'support.function',
        'meta.function-call.generic',
        'variable.function',
        'markup.underline.link',
        'string.other.link',
      ],
      settings: { foreground: code.function },
    },
    {
      scope: [
        'entity.name.type',
        'entity.name.class',
        'entity.name.namespace',
        'entity.other.inherited-class',
        'support.type',
        'support.class',
        'entity.other.attribute-name',
      ],
      settings: { foreground: code.type },
    },
    {
      scope: [
        'constant',
        'constant.numeric',
        'constant.language',
        'constant.character',
        'support.constant',
        'variable.other.constant',
        'variable.other.enummember',
        'keyword.other.unit',
        'constant.other.option',
      ],
      settings: { foreground: code.literal },
    },
    {
      scope: [
        'punctuation',
        'meta.brace',
        'keyword.operator',
        'punctuation.separator',
        'punctuation.terminator',
        'meta.delimiter',
      ],
      settings: { foreground: code.punctuation },
    },
    {
      scope: ['entity.name.command', 'entity.name.function.call.shell', 'support.function.builtin.shell'],
      settings: { foreground: color.secondary },
    },
    {
      // 셸 인자(따옴표 없는 낱말)는 문자열과 구분해 기본 글자색으로 둡니다.
      scope: ['string.unquoted.argument'],
      settings: { foreground: code.foreground },
    },
    {
      scope: ['markup.deleted', 'punctuation.definition.deleted'],
      settings: { foreground: code.deleted },
    },
    {
      scope: ['markup.inserted', 'punctuation.definition.inserted'],
      settings: { foreground: code.inserted },
    },
    {
      scope: ['markup.heading', 'entity.name.section'],
      settings: { foreground: color.ink, fontStyle: 'bold' },
    },
    {
      scope: ['markup.bold'],
      settings: { fontStyle: 'bold' },
    },
    {
      scope: ['markup.italic'],
      settings: { fontStyle: 'italic' },
    },
  ],
}

export default () => ({
  themes: {
    dark: githitsDark,
    light: githitsDark,
  },
})
