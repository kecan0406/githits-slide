<script setup lang="ts">
import { computed } from 'vue'
import { color } from '../styles/tokens'

/**
 * githits.com 첫 화면 오른쪽 아래의 로우폴리 구체(80면)를 코드로 다시 그립니다.
 * 정이십면체를 한 번 쪼갠 80면에 꼭짓점 반지름을 조금씩 흔들고, 왼쪽 위 핑크에서
 * 오른쪽 아래 오렌지로 선을 칠합니다. 앞면 하나를 핑크로 채웁니다.
 * 같은 seed와 rotate면 늘 같은 모양이라 PDF로 뽑아도 화면과 같습니다.
 *
 * 배경으로 깔 때는 class="gh-backdrop-sphere"를 붙입니다(오른쪽 아래, 투명도 .3).
 */
const props = withDefaults(defineProps<{
  seed?: number
  /** x, y, z축 회전(도) */
  rotate?: [number, number, number]
}>(), {
  seed: 7,
  rotate: () => [18, -28, 6],
})

/** 꼭짓점 반지름을 흔드는 정도. 0이면 매끈한 지오데식 구입니다. */
const JITTER = 0.07

type Vec = [number, number, number]

const PHI = (1 + Math.sqrt(5)) / 2
const BASE_VERTICES: Vec[] = [
  [-1, PHI, 0], [1, PHI, 0], [-1, -PHI, 0], [1, -PHI, 0],
  [0, -1, PHI], [0, 1, PHI], [0, -1, -PHI], [0, 1, -PHI],
  [PHI, 0, -1], [PHI, 0, 1], [-PHI, 0, -1], [-PHI, 0, 1],
]
const BASE_FACES: Array<[number, number, number]> = [
  [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
  [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
  [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
  [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
]

function normalize([x, y, z]: Vec): Vec {
  const length = Math.hypot(x, y, z)
  return [x / length, y / length, z / length]
}

/** 정이십면체의 각 면을 넷으로 쪼갭니다: 꼭짓점 42개, 면 80개. */
function icosphere(): { vertices: Vec[], faces: Array<[number, number, number]> } {
  const vertices = BASE_VERTICES.map(normalize)
  const midpoints = new Map<string, number>()
  const midpoint = (a: number, b: number): number => {
    const key = a < b ? `${a}-${b}` : `${b}-${a}`
    const cached = midpoints.get(key)
    if (cached !== undefined)
      return cached
    const [va, vb] = [vertices[a], vertices[b]]
    const index = vertices.push(normalize([(va[0] + vb[0]) / 2, (va[1] + vb[1]) / 2, (va[2] + vb[2]) / 2])) - 1
    midpoints.set(key, index)
    return index
  }
  const faces = BASE_FACES.flatMap(([a, b, c]): Array<[number, number, number]> => {
    const ab = midpoint(a, b)
    const bc = midpoint(b, c)
    const ca = midpoint(c, a)
    return [[a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]]
  })
  return { vertices, faces }
}

const SPHERE = icosphere()

/** 시드가 같으면 같은 수열을 내는 작은 난수 생성기(mulberry32) */
function random(seed: number): () => number {
  let state = seed >>> 0
  return () => {
    state = (state + 0x6D2B79F5) >>> 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function rotation([rx, ry, rz]: [number, number, number]): (v: Vec) => Vec {
  const [a, b, c] = [rx, ry, rz].map(degree => (degree * Math.PI) / 180)
  return ([x, y, z]) => {
    const y1 = y * Math.cos(a) - z * Math.sin(a)
    const z1 = y * Math.sin(a) + z * Math.cos(a)
    const x2 = x * Math.cos(b) + z1 * Math.sin(b)
    const z2 = -x * Math.sin(b) + z1 * Math.cos(b)
    return [x2 * Math.cos(c) - y1 * Math.sin(c), x2 * Math.sin(c) + y1 * Math.cos(c), z2]
  }
}

function hexToRgb(hex: string): Vec {
  const value = Number.parseInt(hex.slice(1), 16)
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255]
}

const FROM = hexToRgb(color.primary)
const TO = hexToRgb(color.secondary)

function mix(t: number): string {
  const [r, g, b] = FROM.map((start, i) => Math.round(start + (TO[i] - start) * t))
  return `rgb(${r} ${g} ${b})`
}

const polygons = computed(() => {
  const next = random(props.seed)
  const rotate = rotation(props.rotate)
  const points = SPHERE.vertices.map(([x, y, z]) => {
    const radius = 1 + (next() - 0.5) * 2 * JITTER
    return rotate([x * radius, y * radius, z * radius])
  })
  const faces = SPHERE.faces.map((face, index) => {
    const corners = face.map(i => points[i])
    const cx = (corners[0][0] + corners[1][0] + corners[2][0]) / 3
    const cy = (corners[0][1] + corners[1][1] + corners[2][1]) / 3
    const depth = (corners[0][2] + corners[1][2] + corners[2][2]) / 3
    const t = Math.min(1, Math.max(0, (cx - cy) / 2.4 + 0.5))
    return {
      index,
      depth,
      stroke: mix(t),
      points: corners.map(([x, y]) => `${(50 + x * 46).toFixed(2)},${(50 - y * 46).toFixed(2)}`).join(' '),
    }
  })
  const front = faces.filter(face => face.depth > 0.3)
  const filled = front[Math.floor(next() * front.length)]?.index
  return faces
    .sort((a, b) => a.depth - b.depth)
    .map(face => ({
      ...face,
      fill: face.index === filled ? color.primary : 'none',
      strokeOpacity: face.depth > 0 ? 0.6 : 0.3,
    }))
})
</script>

<template>
  <svg class="gh-sphere" viewBox="0 0 100 100" aria-hidden="true">
    <polygon
      v-for="polygon in polygons"
      :key="polygon.index"
      :points="polygon.points"
      :fill="polygon.fill"
      :stroke="polygon.stroke"
      :stroke-opacity="polygon.strokeOpacity"
      stroke-width="0.3"
      stroke-linejoin="round"
    />
  </svg>
</template>

<style>
:where(.gh-sphere) {
  display: block;
  width: 100%;
  aspect-ratio: 1;
  overflow: visible;
}
</style>
