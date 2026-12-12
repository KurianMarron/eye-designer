import { useState } from 'react'
import { buildDesign, CATEGORIES, type Selection } from '../options'
import { EyeSvg } from './EyeSvg'

interface Props {
  selection: Selection
  onChange: (next: Selection) => void
}

/** サイドバー上部のタブ。1つのタブに複数の項目（例：ハイライトの形と配置）をまとめられる */
const TABS: { id: string; label: string; sections: (keyof Selection)[] }[] = [
  { id: 'color', label: '色', sections: ['color'] },
  { id: 'aspect', label: '形状', sections: ['aspect'] },
  { id: 'iris', label: '虹彩', sections: ['iris'] },
  { id: 'pupil', label: '瞳孔', sections: ['pupil'] },
  { id: 'highlight', label: 'ハイライト', sections: ['highlightShape', 'highlightLayout'] },
]

/**
 * タブで項目を切り替え、その項目の選択肢をカードで並べる。
 * カードの絵は「今の瞳でその選択肢だけ変えたもの」なので、選ぶ前に仕上がりが分かる
 */
export function OptionPicker({ selection, onChange }: Props) {
  const [activeId, setActiveId] = useState(TABS[0].id)
  const tab = TABS.find((t) => t.id === activeId) ?? TABS[0]

  return (
    <div className="picker">
      <div className="picker-tabs" role="tablist">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={t.id === activeId}
            className={'picker-tab' + (t.id === activeId ? ' is-active' : '')}
            onClick={() => setActiveId(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="picker-panel" role="tabpanel">
        {tab.sections.map((key) => {
          const category = CATEGORIES.find((c) => c.key === key)!
          return (
            <section key={key} className="picker-section">
              {/* 1つのタブに複数の項目があるときだけ、項目名の見出しを出す */}
              {tab.sections.length > 1 && <h3>{category.label}</h3>}
              <div className="picker-cards">
                {category.options.map((o) => {
                  const isSelected = selection[key] === o.id
                  const preview = buildDesign({ ...selection, [key]: o.id })
                  return (
                    <button
                      key={o.id}
                      type="button"
                      className={'option-card' + (isSelected ? ' is-selected' : '')}
                      onClick={() => onChange({ ...selection, [key]: o.id })}
                      aria-pressed={isSelected}
                    >
                      <EyeSvg design={preview} size={84} />
                      <span>{o.name}</span>
                    </button>
                  )
                })}
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}
