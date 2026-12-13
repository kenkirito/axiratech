'use client'

import { useEffect, useRef, useState } from 'react'
import { processSteps } from '@/content/site'

/** Four small illustrative visuals, one per step. Crossfade as the matching step scrolls into view. */
function Visual({ i }: { i: number }) {
  if (i === 0)
    return (
      <div className="pv pv-discovery">
        {['Goals & users', 'Technical constraints', 'Scope & priorities', 'Roadmap & milestones'].map((t, k) => (
          <div key={t} className="pv-row" style={{ transitionDelay: `${k * 90}ms` }}>
            <span className="pv-check">✓</span>
            <span>{t}</span>
          </div>
        ))}
      </div>
    )
  if (i === 1)
    return (
      <div className="pv pv-design">
        <div className="pv-wire pv-wire-nav" />
        <div className="pv-wire pv-wire-hero" />
        <div className="pv-wire-grid">
          <div className="pv-wire" /><div className="pv-wire" /><div className="pv-wire" />
        </div>
        <div className="pv-wire pv-wire-cta" />
      </div>
    )
  if (i === 2)
    return (
      <div className="pv pv-build">
        <pre aria-hidden="true">{`function ship(feature) {
  review(feature)
  test(feature)
  return deploy(feature)
}`}</pre>
        <div className="pv-sprint">
          {['Sprint 1', 'Sprint 2', 'Sprint 3'].map((s, k) => (
            <span key={s} className="pv-pill" style={{ transitionDelay: `${k * 120}ms` }}>{s}</span>
          ))}
        </div>
      </div>
    )
  return (
    <div className="pv pv-launch">
      <svg viewBox="0 0 240 110" className="pv-chart" aria-hidden="true">
        <defs>
          <linearGradient id="pvg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="currentColor" stopOpacity=".35" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 95 C40 90 60 80 90 66 S150 40 180 28 S225 12 240 8 V110 H0Z" fill="url(#pvg)" />
        <path className="pv-line" d="M0 95 C40 90 60 80 90 66 S150 40 180 28 S225 12 240 8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      <div className="pv-live"><span className="term-live" /> Deployed · monitoring on</div>
    </div>
  )
}

export default function ProcessScroll() {
  const [active, setActive] = useState(0)
  const refs = useRef<(HTMLLIElement | null)[]>([])

  useEffect(() => {
    // Pick the step whose centre is closest to the viewport's vertical middle.
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i))
        })
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    )
    refs.current.forEach(el => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <div className="proc2">
      <div className="proc2-visual" aria-hidden="true">
        <div className="proc2-frame">
          <div className="proc2-step-label">
            <span>{processSteps[active].n}</span> {processSteps[active].title}
          </div>
          {processSteps.map((_, i) => (
            <div key={i} className={`proc2-pane${i === active ? ' on' : ''}`}>
              <Visual i={i} />
            </div>
          ))}
          <div className="proc2-dots">
            {processSteps.map((_, i) => (
              <span key={i} className={i === active ? 'on' : ''} />
            ))}
          </div>
        </div>
      </div>

      <ol className="proc2-steps">
        {processSteps.map((s, i) => (
          <li
            key={s.n}
            data-i={i}
            ref={el => { refs.current[i] = el }}
            className={`proc2-step${i === active ? ' on' : ''}`}
          >
            <div className="proc2-num">{s.n}</div>
            <h3 className="proc-title">{s.title}</h3>
            <p className="proc-desc">{s.desc}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}
