/** 瞳孔の形 */
export type PupilShape = 'circle' | 'slit' | 'heart' | 'star' | 'diamond'

/** ハイライトの形 */
export type HighlightShape = 'circle' | 'oval' | 'sparkle' | 'star' | 'heart'

/**
 * 虹彩（明）の形
 * - radial: 丸。下寄りの楕円が明るい色になる
 * - linear: リニア。虹彩の下側が明るい色になる
 */
export type IrisGradient = 'radial' | 'linear'

/*
 * レイヤーは暗い色から順に重ねる（下から）:
 *   ふちの輪 → 虹彩（暗） → 虹彩（明） → 瞳孔 → ハイライト
 * 各パーツの blur は 0（くっきり）〜 1（強くぼかす）。ぼかしの強さはパーツの大きさに比例する
 */

/** ふちの輪：虹彩全体の大きさの、一番暗いベースの楕円 */
export interface RingLayer {
  color: string
  blur: number
}

/** 虹彩（暗）：ふちの輪の内側に重ねる楕円 */
export interface IrisDarkLayer {
  color: string
  /** ふちの輪に対する大きさ (0.6〜1)。1 にするとふちの輪は見えなくなる */
  size: number
  blur: number
}

/** 虹彩（明）：虹彩（暗）の上に重ねる明るい部分 */
export interface IrisLightLayer {
  color: string
  gradient: IrisGradient
  blur: number
}

/** 瞳孔 */
export interface PupilLayer {
  shape: PupilShape
  color: string
  /** 虹彩の半径に対する大きさ (0〜0.9)。0 で瞳孔なし */
  size: number
  blur: number
}

/** ハイライト（白い光）。座標は虹彩の中心を (0,0)、半径を 1 とした相対値 */
export interface Highlight {
  shape: HighlightShape
  x: number
  y: number
  r: number
  opacity: number
  blur: number
}

/** 瞳1つ分のデザイン */
export interface EyeDesign {
  /** 読み上げ用の名前 */
  name: string
  ring: RingLayer
  irisDark: IrisDarkLayer
  irisLight: IrisLightLayer
  pupil: PupilLayer
  highlights: Highlight[]
  /** 縦横比（横 / 縦）。1 で正円、1 未満で縦長、1 より大きいと横長 */
  aspectRatio: number
}
