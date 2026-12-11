import { EyeSvg } from './components/EyeSvg'
import { PRESETS } from './presets'
import type { EyeDesign } from './types'

/** ぼかし確認用のベース（全パーツぼかし 0） */
const BLUR_TEST: EyeDesign = {
  id: 'blur-test',
  name: 'ぼかし確認',
  ring: { color: '#200000', blur: 0 },
  irisDark: { color: '#600000', size: 0.85, blur: 0 },
  irisLight: { color: '#ff8000', gradient: 'radial', blur: 0 },
  pupil: { shape: 'circle', color: '#100000', size: 0.3, blur: 0 },
  highlights: [{ x: -0.35, y: -0.4, r: 0.18, opacity: 0.95, blur: 0 }],
  aspectRatio: 0.8,
}

/** パーツごとに、そのパーツだけぼかしを変えた瞳を作る */
const BLUR_ROWS: { label: string; make: (b: number) => EyeDesign }[] = [
  { label: 'ふちの輪', make: (b) => ({ ...BLUR_TEST, ring: { ...BLUR_TEST.ring, blur: b } }) },
  { label: '虹彩（暗）', make: (b) => ({ ...BLUR_TEST, irisDark: { ...BLUR_TEST.irisDark, blur: b } }) },
  { label: '虹彩（明・丸）', make: (b) => ({ ...BLUR_TEST, irisLight: { ...BLUR_TEST.irisLight, blur: b } }) },
  {
    label: '虹彩（明・リニア）',
    make: (b) => ({ ...BLUR_TEST, irisLight: { ...BLUR_TEST.irisLight, gradient: 'linear', blur: b } }),
  },
  { label: '瞳孔', make: (b) => ({ ...BLUR_TEST, pupil: { ...BLUR_TEST.pupil, blur: b } }) },
  {
    label: 'ハイライト',
    make: (b) => ({ ...BLUR_TEST, highlights: BLUR_TEST.highlights.map((h) => ({ ...h, blur: b })) }),
  },
]

function App() {
  return (
    <main style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>Eye Designer</h1>
      <p>描画テスト中（見本）</p>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
          gap: '1.5rem',
          maxWidth: 960,
          margin: '2rem auto',
        }}
      >
        {PRESETS.map((d) => (
          <figure key={d.id} style={{ margin: 0 }}>
            <EyeSvg design={d} size={160} />
            <figcaption>{d.name}</figcaption>
          </figure>
        ))}
      </div>

      <h2>パーツごとのぼかしの確認（0 / 0.25 / 0.5 / 0.75 / 1）</h2>
      <table style={{ margin: '0 auto', borderSpacing: '0.5rem' }}>
        <tbody>
          {BLUR_ROWS.map((row) => (
            <tr key={row.label}>
              <th style={{ textAlign: 'right', fontWeight: 'normal', paddingRight: '0.5rem' }}>{row.label}</th>
              {[0, 0.25, 0.5, 0.75, 1].map((b) => (
                <td key={b}>
                  <EyeSvg design={row.make(b)} size={110} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <h2>左右反転の確認</h2>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
        <EyeSvg design={PRESETS[1]} size={140} mirrored />
        <EyeSvg design={PRESETS[1]} size={140} />
      </div>
    </main>
  )
}

export default App
