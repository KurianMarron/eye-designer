import type {
  EyeDesign,
  Highlight,
  HighlightShape,
  IrisDarkLayer,
  IrisLightLayer,
  PupilLayer,
  RingLayer,
} from './types'

/*
 * 瞳は「色」「形状（縦横比）」「虹彩のタイプ」「瞳孔」「ハイライトの形」「ハイライトの配置」を
 * それぞれ選んで組み合わせて作る。選択肢を増やしたいときは、各リストに1件追加するだけで良い。
 * id は同じリストの中で重ならない英数字にすること
 */

/* ---------- 色 ---------- */

export interface ColorOption {
  id: string
  name: string
  ring: string
  dark: string
  light: string
  pupil: string
}

export const COLOR_OPTIONS: ColorOption[] = [
  { id: 'brown', name: 'ブラウン', ring: '#1e0e03', dark: '#3a1e0a', light: '#c98a3c', pupil: '#120a04' },
  { id: 'black', name: 'ブラック', ring: '#050505', dark: '#1a1412', light: '#5a4030', pupil: '#000000' },
  { id: 'gray', name: 'グレー', ring: '#1c2630', dark: '#3d4f5e', light: '#b5c7d3', pupil: '#0d1115' },
  { id: 'silver', name: 'シルバー', ring: '#2a2a35', dark: '#6a6a7a', light: '#f0f0ff', pupil: '#15151a' },
  { id: 'blue', name: 'ブルー', ring: '#06143a', dark: '#0e2a66', light: '#5fc0ff', pupil: '#0a1530' },
  { id: 'aqua', name: 'アクア', ring: '#022a30', dark: '#0a5a66', light: '#7ff0ff', pupil: '#021a20' },
  { id: 'emerald', name: 'エメラルド', ring: '#03261a', dark: '#0a5a3a', light: '#5ee0a0', pupil: '#021a10' },
  { id: 'lime', name: 'ライム', ring: '#0a2a05', dark: '#2a6a10', light: '#d8ff60', pupil: '#0a0f05' },
  { id: 'gold', name: 'ゴールド', ring: '#4a2800', dark: '#8a4a05', light: '#ffd84a', pupil: '#111111' },
  { id: 'orange', name: 'オレンジ', ring: '#2a0a00', dark: '#8a2a00', light: '#ffa020', pupil: '#0a0300' },
  { id: 'red', name: 'レッド', ring: '#1a0002', dark: '#3a0004', light: '#ff3b2f', pupil: '#1a0003' },
  { id: 'pink', name: 'ピンク', ring: '#5a0a2d', dark: '#8a1448', light: '#ff8cc0', pupil: '#4a0826' },
  { id: 'purple', name: 'パープル', ring: '#1a0630', dark: '#4a1a80', light: '#c48cff', pupil: '#12052a' },
]

/* ---------- 虹彩のタイプ（色以外の、ふち・グラデーション・ぼかし） ---------- */

export interface IrisOption {
  id: string
  name: string
  ring: Omit<RingLayer, 'color'>
  irisDark: Omit<IrisDarkLayer, 'color'>
  irisLight: Omit<IrisLightLayer, 'color'>
}

export const IRIS_OPTIONS: IrisOption[] = [
  {
    id: 'natural',
    name: 'ナチュラル',
    ring: { blur: 0.3 },
    irisDark: { size: 0.9, blur: 0.15 },
    irisLight: { gradient: 'radial', blur: 0.7 },
  },
  {
    id: 'radial-sharp',
    name: 'くっきり丸',
    ring: { blur: 0 },
    irisDark: { size: 0.9, blur: 0 },
    irisLight: { gradient: 'radial', blur: 0 },
  },
  {
    id: 'radial-soft',
    name: 'ふんわり丸',
    ring: { blur: 0.2 },
    irisDark: { size: 0.9, blur: 0.25 },
    irisLight: { gradient: 'radial', blur: 1 },
  },
  {
    id: 'linear-sharp',
    name: 'くっきり上下',
    ring: { blur: 0 },
    irisDark: { size: 0.9, blur: 0 },
    irisLight: { gradient: 'linear', blur: 0 },
  },
  {
    id: 'linear-soft',
    name: 'グラデ上下',
    ring: { blur: 0 },
    irisDark: { size: 0.9, blur: 0.1 },
    irisLight: { gradient: 'linear', blur: 0.7 },
  },
  {
    id: 'thick-ring',
    name: 'ふち太め',
    ring: { blur: 0 },
    irisDark: { size: 0.8, blur: 0.1 },
    irisLight: { gradient: 'radial', blur: 0.6 },
  },
  {
    id: 'no-ring',
    name: 'ふちなし',
    ring: { blur: 0 },
    irisDark: { size: 1, blur: 0 },
    irisLight: { gradient: 'radial', blur: 0.7 },
  },
  {
    id: 'hazy',
    name: 'ぼんやり',
    ring: { blur: 0.6 },
    irisDark: { size: 0.88, blur: 0.4 },
    irisLight: { gradient: 'radial', blur: 0.9 },
  },
]

/* ---------- 瞳孔 ---------- */

export interface PupilOption {
  id: string
  name: string
  pupil: Omit<PupilLayer, 'color'>
}

export const PUPIL_OPTIONS: PupilOption[] = [
  { id: 'circle', name: '丸', pupil: { shape: 'circle', size: 0.35, blur: 0 } },
  { id: 'circle-small', name: '丸（小）', pupil: { shape: 'circle', size: 0.25, blur: 0 } },
  { id: 'circle-large', name: '丸（大）', pupil: { shape: 'circle', size: 0.48, blur: 0 } },
  { id: 'circle-soft', name: '丸（ぼかし）', pupil: { shape: 'circle', size: 0.38, blur: 0.25 } },
  { id: 'slit', name: '猫目', pupil: { shape: 'slit', size: 0.75, blur: 0 } },
  { id: 'slit-large', name: '猫目（大）', pupil: { shape: 'slit', size: 0.9, blur: 0 } },
  { id: 'heart', name: 'ハート', pupil: { shape: 'heart', size: 0.42, blur: 0 } },
  { id: 'star', name: '星', pupil: { shape: 'star', size: 0.45, blur: 0 } },
  { id: 'diamond', name: 'ひし形', pupil: { shape: 'diamond', size: 0.5, blur: 0 } },
  { id: 'none', name: 'なし', pupil: { shape: 'circle', size: 0, blur: 0 } },
]

/* ---------- ハイライトの形 ---------- */

export interface HighlightShapeOption {
  id: string
  name: string
  shape: HighlightShape
}

export const HIGHLIGHT_SHAPE_OPTIONS: HighlightShapeOption[] = [
  { id: 'circle', name: '丸', shape: 'circle' },
  { id: 'oval', name: 'だ円', shape: 'oval' },
  { id: 'sparkle', name: 'キラッ', shape: 'sparkle' },
  { id: 'star', name: '星', shape: 'star' },
  { id: 'heart', name: 'ハート', shape: 'heart' },
]

/* ---------- ハイライトの配置 ---------- */

/** 形は「ハイライトの形」で決まるので、ここでは位置・大きさ・濃さ・ぼかしだけ持つ */
type HighlightSpot = Omit<Highlight, 'shape'>

export interface HighlightLayoutOption {
  id: string
  name: string
  spots: HighlightSpot[]
}

export const HIGHLIGHT_LAYOUT_OPTIONS: HighlightLayoutOption[] = [
  {
    id: 'basic',
    name: '左上＋右下',
    spots: [
      { x: -0.35, y: -0.4, r: 0.18, opacity: 0.95, blur: 0 },
      { x: 0.4, y: 0.35, r: 0.07, opacity: 0.8, blur: 0 },
    ],
  },
  {
    id: 'single',
    name: '左上だけ',
    spots: [{ x: -0.38, y: -0.42, r: 0.16, opacity: 0.9, blur: 0 }],
  },
  {
    id: 'big',
    name: '大きく1つ',
    spots: [{ x: -0.3, y: -0.35, r: 0.27, opacity: 0.9, blur: 0 }],
  },
  {
    id: 'top-two',
    name: '上に2つ',
    spots: [
      { x: -0.35, y: -0.42, r: 0.16, opacity: 0.95, blur: 0 },
      { x: 0.08, y: -0.58, r: 0.08, opacity: 0.85, blur: 0 },
    ],
  },
  {
    id: 'sparkle',
    name: 'キラキラ',
    spots: [
      { x: -0.35, y: -0.4, r: 0.16, opacity: 0.95, blur: 0 },
      { x: 0.42, y: 0.3, r: 0.07, opacity: 0.85, blur: 0 },
      { x: 0.2, y: -0.55, r: 0.05, opacity: 0.8, blur: 0 },
      { x: -0.5, y: 0.35, r: 0.04, opacity: 0.7, blur: 0 },
    ],
  },
  {
    id: 'soft',
    name: 'ふんわり',
    spots: [
      { x: -0.33, y: -0.38, r: 0.17, opacity: 0.85, blur: 0.35 },
      { x: 0.38, y: 0.32, r: 0.06, opacity: 0.6, blur: 0.3 },
    ],
  },
  { id: 'none', name: 'なし', spots: [] },
]

/* ---------- 形状（縦横比） ---------- */

export interface AspectOption {
  id: string
  name: string
  aspectRatio: number
}

export const ASPECT_OPTIONS: AspectOption[] = [
  { id: 'round', name: '正円', aspectRatio: 1 },
  { id: 'tall-slight', name: 'やや縦長', aspectRatio: 0.88 },
  { id: 'tall', name: '縦長', aspectRatio: 0.75 },
  { id: 'wide-slight', name: 'やや横長', aspectRatio: 1.12 },
  { id: 'wide', name: '横長', aspectRatio: 1.25 },
]

/* ---------- 組み合わせ ---------- */

/** 各項目でどれを選んでいるか（選択肢の id） */
export interface Selection {
  color: string
  iris: string
  pupil: string
  highlightShape: string
  highlightLayout: string
  aspect: string
}

export const DEFAULT_SELECTION: Selection = {
  color: 'brown',
  iris: 'natural',
  pupil: 'circle',
  highlightShape: 'circle',
  highlightLayout: 'basic',
  aspect: 'round',
}

/** 画面に並べる項目（タブ）の一覧 */
export const CATEGORIES: { key: keyof Selection; label: string; options: { id: string; name: string }[] }[] = [
  { key: 'color', label: '色', options: COLOR_OPTIONS },
  { key: 'aspect', label: '形状', options: ASPECT_OPTIONS },
  { key: 'iris', label: '虹彩', options: IRIS_OPTIONS },
  { key: 'pupil', label: '瞳孔', options: PUPIL_OPTIONS },
  { key: 'highlightShape', label: 'ハイライトの形', options: HIGHLIGHT_SHAPE_OPTIONS },
  { key: 'highlightLayout', label: 'ハイライトの配置', options: HIGHLIGHT_LAYOUT_OPTIONS },
]

/** id から選択肢を探す。見つからなければ先頭を返す */
function pick<T extends { id: string }>(list: T[], id: string): T {
  return list.find((o) => o.id === id) ?? list[0]
}

/** 選んだ組み合わせから瞳のデザインを組み立てる */
export function buildDesign(sel: Selection): EyeDesign {
  const color = pick(COLOR_OPTIONS, sel.color)
  const iris = pick(IRIS_OPTIONS, sel.iris)
  const pupil = pick(PUPIL_OPTIONS, sel.pupil)
  const hlShape = pick(HIGHLIGHT_SHAPE_OPTIONS, sel.highlightShape)
  const hlLayout = pick(HIGHLIGHT_LAYOUT_OPTIONS, sel.highlightLayout)
  const aspect = pick(ASPECT_OPTIONS, sel.aspect)

  return {
    name: `${color.name}の瞳（${iris.name}・瞳孔：${pupil.name}）`,
    ring: { ...iris.ring, color: color.ring },
    irisDark: { ...iris.irisDark, color: color.dark },
    irisLight: { ...iris.irisLight, color: color.light },
    pupil: { ...pupil.pupil, color: color.pupil },
    highlights: hlLayout.spots.map((s) => ({ ...s, shape: hlShape.shape })),
    aspectRatio: aspect.aspectRatio,
  }
}
