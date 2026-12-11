import type { EyeDesign, Highlight } from './types'

/** よく使うハイライトの配置 */
const HL_BASIC: Highlight[] = [
  { x: -0.35, y: -0.4, r: 0.18, opacity: 0.95, blur: 0 },
  { x: 0.4, y: 0.35, r: 0.07, opacity: 0.8, blur: 0 },
]

/**
 * プリセット一覧。新しい瞳を増やしたいときはここに追加するだけで良い。
 * （手順2では描画確認用の見本。手順3で数を増やしてギャラリーに並べる）
 */
export const PRESETS: EyeDesign[] = [
  {
    id: 'natural-brown',
    name: 'ナチュラル（茶）',
    ring: { color: '#1e0e03', blur: 0.3 },
    irisDark: { color: '#3a1e0a', size: 0.9, blur: 0.15 },
    irisLight: { color: '#c98a3c', gradient: 'radial', blur: 0.7 },
    pupil: { shape: 'circle', color: '#120a04', size: 0.36, blur: 0.1 },
    highlights: HL_BASIC,
    aspectRatio: 1,
  },
  {
    id: 'cat-gold',
    name: '猫目（金）',
    ring: { color: '#4a2800', blur: 0 },
    irisDark: { color: '#8a4a05', size: 0.9, blur: 0.1 },
    irisLight: { color: '#ffd84a', gradient: 'linear', blur: 0.8 },
    pupil: { shape: 'slit', color: '#111', size: 0.75, blur: 0 },
    highlights: [{ x: -0.4, y: -0.45, r: 0.14, opacity: 0.9, blur: 0 }],
    aspectRatio: 1,
  },
  {
    id: 'heart-pink',
    name: 'ハート（ピンク）',
    ring: { color: '#5a0a2d', blur: 0 },
    irisDark: { color: '#8a1448', size: 0.92, blur: 0.2 },
    irisLight: { color: '#ff8cc0', gradient: 'radial', blur: 0.5 },
    pupil: { shape: 'heart', color: '#4a0826', size: 0.42, blur: 0 },
    highlights: HL_BASIC,
    aspectRatio: 1,
  },
  {
    id: 'star-blue',
    name: '星（青）',
    ring: { color: '#06143a', blur: 0 },
    irisDark: { color: '#0e2a66', size: 0.9, blur: 0 },
    irisLight: { color: '#5fc0ff', gradient: 'linear', blur: 0.6 },
    pupil: { shape: 'star', color: '#0a1530', size: 0.45, blur: 0 },
    highlights: HL_BASIC,
    aspectRatio: 1,
  },
  {
    id: 'red-vertical',
    name: '縦長（赤）',
    ring: { color: '#1a0002', blur: 0.5 },
    irisDark: { color: '#3a0004', size: 0.88, blur: 0.3 },
    irisLight: { color: '#ff3b2f', gradient: 'radial', blur: 1 },
    pupil: { shape: 'circle', color: '#1a0003', size: 0.34, blur: 0.25 },
    highlights: [
      { x: -0.35, y: -0.4, r: 0.18, opacity: 0.95, blur: 0.3 },
      { x: 0.4, y: 0.35, r: 0.07, opacity: 0.8, blur: 0 },
    ],
    aspectRatio: 0.75,
  },
  {
    id: 'diamond-green',
    name: 'ひし形（緑・横長）',
    ring: { color: '#0c3a14', blur: 0 },
    irisDark: { color: '#0c3a14', size: 1, blur: 0 },
    irisLight: { color: '#8ee86a', gradient: 'linear', blur: 0 },
    pupil: { shape: 'diamond', color: '#062010', size: 0.5, blur: 0 },
    highlights: [{ x: -0.3, y: -0.35, r: 0.2, opacity: 0.85, blur: 0 }],
    aspectRatio: 1.2,
  },
]
