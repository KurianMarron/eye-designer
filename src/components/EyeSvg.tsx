import { useId } from 'react'
import type { EyeDesign, PupilShape } from '../types'

/** 虹彩（ふちの輪）の半径（SVG 内部の座標単位）。viewBox は余白込みで -R(1+PAD)〜R(1+PAD) の正方形 */
const R = 100

/** 「丸」の明るい楕円（虹彩（暗）の半径を 1 とした相対値） */
const RADIAL_SPOT = { cy: 0.42, rx: 0.68, ry: 0.48 }
/** 「リニア」の明るい部分の上端（虹彩（暗）の中心 0、上端 -1、下端 1） */
const LINEAR_EDGE = 0.1

/** blur = 1 のとき、パーツの大きさ（半径）に対してどれだけぼかすか */
const BLUR_PER_SIZE = 0.4
/** ふちの輪だけは外側へぼけるので、余白（PAD）に収まる強さにする */
const RING_BLUR_PER_SIZE = 0.1
/** ふちの輪の外側のぼかし用の余白（虹彩の半径に対する割合） */
export const PAD = 0.25

/** ぼかしがはみ出しても切れないよう、フィルターの範囲は広めに取る */
const FILTER_REGION = { x: -R * 2, y: -R * 2, width: R * 4, height: R * 4 }

/** 半径 1 を基準にした瞳孔の形（パス） */
function pupilPath(shape: Exclude<PupilShape, 'circle'>): string {
  switch (shape) {
    case 'slit':
      // 猫目：上下がとがった縦長の形
      return 'M0,-1 Q0.42,0 0,1 Q-0.42,0 0,-1Z'
    case 'diamond':
      return 'M0,-1 L0.6,0 L0,1 L-0.6,0Z'
    case 'heart':
      return (
        'M0,0.9 C-0.2,0.7 -1,0.25 -1,-0.3 C-1,-0.75 -0.55,-0.95 -0.3,-0.9 ' +
        'C-0.12,-0.86 0,-0.7 0,-0.55 C0,-0.7 0.12,-0.86 0.3,-0.9 ' +
        'C0.55,-0.95 1,-0.75 1,-0.3 C1,0.25 0.2,0.7 0,0.9Z'
      )
    case 'star': {
      const pts: string[] = []
      for (let i = 0; i < 10; i++) {
        const r = i % 2 === 0 ? 1 : 0.45
        const a = (Math.PI / 5) * i - Math.PI / 2
        pts.push(`${(r * Math.cos(a)).toFixed(3)},${(r * Math.sin(a)).toFixed(3)}`)
      }
      return `M${pts.join(' L')}Z`
    }
  }
}

/** 縦横比から X/Y の拡大率を求める（長い方の辺を 1 にする） */
function aspectScale(aspectRatio: number): { sx: number; sy: number } {
  return aspectRatio < 1 ? { sx: aspectRatio, sy: 1 } : { sx: 1, sy: 1 / aspectRatio }
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v))

/** ぼかし用の SVG フィルター。blur が 0 のときは作らない */
function BlurFilter({ id, std }: { id: string; std: number }) {
  if (std <= 0) return null
  return (
    <filter id={id} filterUnits="userSpaceOnUse" {...FILTER_REGION} colorInterpolationFilters="sRGB">
      <feGaussianBlur stdDeviation={std} />
    </filter>
  )
}

interface Props {
  design: EyeDesign
  /** 表示サイズ（px や mm など CSS の長さ）。省略時は親の幅いっぱい */
  size?: number | string
  /** 左右反転（左目用など） */
  mirrored?: boolean
  className?: string
}

/** 瞳のデザインを SVG で描く。一覧・比較・印刷出力すべてで使う共通部品 */
export function EyeSvg({ design, size = '100%', mirrored = false, className }: Props) {
  // SVG 内の id は文書全体で一意でなければならないため、記号を除いた useId を接頭辞にする
  const uid = 'eye' + useId().replace(/[^a-zA-Z0-9]/g, '')
  const { ring, irisDark, irisLight, pupil, highlights } = design
  const { sx, sy } = aspectScale(design.aspectRatio)

  const darkR = R * irisDark.size
  const pupilR = R * pupil.size
  const spot = { cy: darkR * RADIAL_SPOT.cy, rx: darkR * RADIAL_SPOT.rx, ry: darkR * RADIAL_SPOT.ry }

  // 各パーツのぼかしの強さ（パーツの大きさに比例）
  const std = {
    ring: clamp01(ring.blur) * R * RING_BLUR_PER_SIZE,
    dark: clamp01(irisDark.blur) * darkR * BLUR_PER_SIZE,
    light:
      clamp01(irisLight.blur) * (irisLight.gradient === 'radial' ? spot.ry : darkR * 0.5) * BLUR_PER_SIZE,
    pupil: clamp01(pupil.blur) * pupilR * BLUR_PER_SIZE,
  }
  const f = (name: string, s: number) => (s > 0 ? `url(#${uid}-${name})` : undefined)

  return (
    <svg
      viewBox={`${-R * (1 + PAD)} ${-R * (1 + PAD)} ${R * 2 * (1 + PAD)} ${R * 2 * (1 + PAD)}`}
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label={design.name}
    >
      <defs>
        <BlurFilter id={`${uid}-ring`} std={std.ring} />
        <BlurFilter id={`${uid}-dark`} std={std.dark} />
        <BlurFilter id={`${uid}-light`} std={std.light} />
        <BlurFilter id={`${uid}-pupil`} std={std.pupil} />
        {highlights.map((h, i) => (
          <BlurFilter key={i} id={`${uid}-hl${i}`} std={clamp01(h.blur) * h.r * R * Math.min(sx, sy) * BLUR_PER_SIZE} />
        ))}
        {/* ふちの輪の外にははみ出さない */}
        <clipPath id={`${uid}-clip`}>
          <circle r={R} />
        </clipPath>
        {/* 虹彩（明）は虹彩（暗）の内側だけに描く */}
        <clipPath id={`${uid}-darkclip`}>
          <circle r={darkR} />
        </clipPath>
      </defs>

      <g transform={`scale(${mirrored ? -sx : sx} ${sy})`}>
        {/* 1. ふちの輪（一番暗いベース）。外側のぼかしが見えるよう、ここだけ切り抜かない */}
        <g filter={f('ring', std.ring)}>
          <circle r={R} fill={ring.color} />
        </g>

        <g clipPath={`url(#${uid}-clip)`}>
          {/* 2. 虹彩（暗） */}
          <g filter={f('dark', std.dark)}>
            <circle r={darkR} fill={irisDark.color} />
          </g>

          {/* 3. 虹彩（明） */}
          <g filter={f('light', std.light)}>
            {irisLight.gradient === 'radial' ? (
              <ellipse cy={spot.cy} rx={spot.rx} ry={spot.ry} fill={irisLight.color} />
            ) : (
              <g clipPath={`url(#${uid}-darkclip)`}>
                <rect
                  x={-darkR}
                  y={darkR * LINEAR_EDGE}
                  width={darkR * 2}
                  height={darkR * (1 - LINEAR_EDGE)}
                  fill={irisLight.color}
                />
              </g>
            )}
          </g>

          {/* 4. 瞳孔 */}
          <g filter={f('pupil', std.pupil)}>
            {pupil.shape === 'circle' ? (
              <circle r={pupilR} fill={pupil.color} />
            ) : (
              <path d={pupilPath(pupil.shape)} transform={`scale(${pupilR})`} fill={pupil.color} />
            )}
          </g>
        </g>
      </g>

      {/* 5. ハイライト。縦横比で潰れないよう、位置だけ合わせて円のまま描く */}
      {highlights.map((h, i) => (
        <circle
          key={i}
          cx={h.x * R * sx * (mirrored ? -1 : 1)}
          cy={h.y * R * sy}
          r={h.r * R * Math.min(sx, sy)}
          fill="#fff"
          fillOpacity={h.opacity}
          filter={h.blur > 0 ? `url(#${uid}-hl${i})` : undefined}
        />
      ))}
    </svg>
  )
}
