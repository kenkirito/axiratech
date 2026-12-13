'use client'

import { useEffect, useState } from 'react'

type Line = { kind: 'cmd' | 'ok' | 'info'; text: string }

const LINES: Line[] = [
  { kind: 'cmd', text: 'axira new client-platform' },
  { kind: 'ok', text: 'scaffolded app, auth and CI pipeline' },
  { kind: 'cmd', text: 'axira build --production' },
  { kind: 'ok', text: 'compiled successfully' },
  { kind: 'ok', text: 'type checks and tests passed' },
  { kind: 'cmd', text: 'axira deploy' },
  { kind: 'ok', text: 'live in production' },
]

/** Decorative “build log” that types itself out. Purely illustrative; makes no claims. */
export default function HeroTerminal() {
  const [typed, setTyped] = useState<number>(0) // total characters revealed
  const total = LINES.reduce((n, l) => n + l.text.length, 0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTyped(total)
      return
    }
    let i = 0
    let timer: number
    const tick = () => {
      i += 1
      setTyped(i)
      if (i < total) {
        // Pause briefly at the end of each line.
        let acc = 0
        let atEnd = false
        for (const l of LINES) {
          acc += l.text.length
          if (i === acc) atEnd = true
        }
        timer = window.setTimeout(tick, atEnd ? 380 : l_speed(i))
      }
    }
    timer = window.setTimeout(tick, 600)
    return () => clearTimeout(timer)
  }, [total])

  let remaining = typed
  return (
    <div className="term" role="img" aria-label="Animated terminal showing a project being scaffolded, built and deployed">
      <div className="term-bar">
        <span className="term-dot" /><span className="term-dot" /><span className="term-dot" />
        <span className="term-title">axiratech — build</span>
      </div>
      <div className="term-body" aria-hidden="true">
        {LINES.map((l, idx) => {
          if (remaining <= 0) return null
          const shown = l.text.slice(0, remaining)
          remaining -= l.text.length
          const active = remaining <= 0 && typed < total
          return (
            <div key={idx} className={`term-line term-${l.kind}`}>
              <span className="term-prefix">{l.kind === 'cmd' ? '$' : '✓'}</span>
              <span>{shown}</span>
              {active && <span className="term-caret" />}
            </div>
          )
        })}
        {typed >= total && (
          <div className="term-line term-cmd">
            <span className="term-prefix">$</span>
            <span className="term-caret" />
          </div>
        )}
      </div>
      <div className="term-status">
        <span className="term-live" /> production
        <span className="term-sep">·</span> Next.js
        <span className="term-sep">·</span> TypeScript
      </div>
    </div>
  )
}

function l_speed(i: number) {
  // Small natural jitter so it feels typed, not rendered.
  return 22 + ((i * 37) % 28)
}
