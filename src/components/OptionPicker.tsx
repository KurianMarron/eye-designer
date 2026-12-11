import { useState } from 'react'
import { buildDesign, CATEGORIES, type Selection } from '../options'
import { EyeSvg } from './EyeSvg'

interface Props {
  selection: Selection
  onChange: (next: Selection) => void
}

/**
 * 項目（色・虹彩・瞳孔…）をタブで切り替え、その項目の選択肢をカードで並べる。
 * カードの絵は「今の瞳でその選択肢だけ変えたもの」なので、選ぶ前に仕上がりが分かる
 */
export function OptionPicker({ selection, onChange }: Props) {
  const [activeKey, setActiveKey] = useState<keyof Selection>(CATEGORIES[0].key)
  const category = CATEGORIES.find((c) => c.key === activeKey) ?? CATEGORIES[0]

  return (
    <div className="picker">
      <div className="picker-tabs" role="tablist">
        {CATEGORIES.map((c) => (
          <button
            key={c.key}
            type="button"
            role="tab"
            aria-selected={c.key === activeKey}
            className={'picker-tab' + (c.key === activeKey ? ' is-active' : '')}
            onClick={() => setActiveKey(c.key)}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="picker-cards" role="tabpanel">
        {category.options.map((o) => {
          const isSelected = selection[category.key] === o.id
          const preview = buildDesign({ ...selection, [category.key]: o.id })
          return (
            <button
              key={o.id}
              type="button"
              className={'option-card' + (isSelected ? ' is-selected' : '')}
              onClick={() => onChange({ ...selection, [category.key]: o.id })}
              aria-pressed={isSelected}
            >
              <EyeSvg design={preview} size={84} />
              <span>{o.name}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
