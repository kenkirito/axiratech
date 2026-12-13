'use client'

import { useState } from 'react'
import { techGroups } from '@/content/site'

export default function TechExplorer() {
  const [group, setGroup] = useState(techGroups[0].id)
  const [picked, setPicked] = useState<string | null>(null)

  const current = techGroups.find(g => g.id === group)!
  const active = current.items.find(i => i.name === picked) ?? current.items[0]

  return (
    <div className="tx">
      <div className="tx-tabs" role="tablist" aria-label="Technology categories">
        {techGroups.map(g => (
          <button
            key={g.id}
            role="tab"
            aria-selected={g.id === group}
            className={`tx-tab${g.id === group ? ' on' : ''}`}
            onClick={() => { setGroup(g.id); setPicked(null) }}
          >
            {g.label}
          </button>
        ))}
      </div>

      <div className="tx-grid" role="tabpanel">
        {current.items.map(item => (
          <button
            key={item.name}
            className={`tx-tile${item.name === active.name ? ' on' : ''}`}
            onMouseEnter={() => setPicked(item.name)}
            onFocus={() => setPicked(item.name)}
            onClick={() => setPicked(item.name)}
          >
            <span className="tx-mono" aria-hidden="true">{item.name.replace(/[^A-Za-z]/g, '').slice(0, 2)}</span>
            <span>{item.name}</span>
          </button>
        ))}
      </div>

      <p className="tx-detail" aria-live="polite">
        <strong>{active.name}</strong>
        <span>{active.use}</span>
      </p>
    </div>
  )
}
