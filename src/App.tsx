import { useState } from 'react'
import './App.css'
import { EyeSvg } from './components/EyeSvg'
import { OptionPicker } from './components/OptionPicker'
import { DevTest } from './DevTest'
import { buildDesign, CATEGORIES, DEFAULT_SELECTION, type Selection } from './options'

/** URL の末尾に ?test を付けると描画確認画面を出す（開発用） */
const IS_TEST = new URLSearchParams(window.location.search).has('test')

function App() {
  const [selection, setSelection] = useState<Selection>(DEFAULT_SELECTION)
  const design = buildDesign(selection)

  if (IS_TEST) return <DevTest />

  return (
    <div className="app">
      <header className="app-header">
        <h1>Eye Designer</h1>
        <p>色や形をえらんで、好きな瞳をつくってください</p>
      </header>

      <main className="app-main">
        <section className="preview" aria-label="今の瞳">
          {/* サイドバーは瞳の編集に集中させ、できあがった瞳の保存・印刷はプレビュー側に置く */}
          <div className="preview-toolbar">
            <button
              type="button"
              className="output-button"
              onClick={() => window.alert('印刷用データの出力は準備中です。')}
            >
              保存・印刷
            </button>
          </div>

          {/* 光の向きをそろえるため、左右とも同じ向きで表示する */}
          <div className="preview-pair">
            <figure>
              <EyeSvg design={design} />
              <figcaption>右目</figcaption>
            </figure>
            <figure>
              <EyeSvg design={design} />
              <figcaption>左目</figcaption>
            </figure>
          </div>

          <dl className="preview-summary">
            {CATEGORIES.map((c) => (
              <div key={c.key}>
                <dt>{c.label}</dt>
                <dd>{c.options.find((o) => o.id === selection[c.key])?.name}</dd>
              </div>
            ))}
          </dl>
          <button type="button" className="reset-button" onClick={() => setSelection(DEFAULT_SELECTION)}>
            最初にもどす
          </button>
        </section>

        <section className="options" aria-label="えらぶ">
          <OptionPicker selection={selection} onChange={setSelection} />
        </section>
      </main>
    </div>
  )
}

export default App
