'use client'

import { useMemo, useState } from 'react'
import { estimator } from '@/content/site'

export default function Estimator() {
  const [type, setType] = useState(estimator.types[0].id)
  const [scope, setScope] = useState(estimator.scopes[0].id)
  const [extras, setExtras] = useState<string[]>([])

  const result = useMemo(() => {
    const t = estimator.types.find(x => x.id === type)!
    const s = estimator.scopes.find(x => x.id === scope)!
    const add = estimator.extras.filter(e => extras.includes(e.id)).reduce((n, e) => n + e.weeks, 0)
    const lo = Math.max(2, Math.round(s.weeks[0] * t.factor + add * 0.6))
    const hi = Math.max(lo + 1, Math.round(s.weeks[1] * t.factor + add))
    return { lo, hi, t, s }
  }, [type, scope, extras])

  const toggle = (id: string) => setExtras(x => (x.includes(id) ? x.filter(i => i !== id) : [...x, id]))

  // Short ranges read in weeks ("8–14 weeks"); longer ones in months ("4–6 months").
  const m = (w: number) => Math.max(1, Math.round(w / 4.345))
  const label = result.hi >= 16 ? `${m(result.lo)}–${m(result.hi)} months` : `${result.lo}–${result.hi} weeks`

  const sendToTeam = () => {
    const picked = estimator.extras.filter(e => extras.includes(e.id)).map(e => e.label)
    const form = document.getElementById('contactForm') as HTMLFormElement | null
    if (!form) return
    const set = (name: string, value: string) => {
      const el = form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null
      if (!el) return
      el.value = value
      el.dispatchEvent(new Event('input', { bubbles: true }))
    }
    set('service', result.t.service)
    set(
      'message',
      `Project: ${result.t.label} (${result.s.label})\nExtras: ${picked.length ? picked.join(', ') : 'none'}\nEstimator timeline: ${label}\n\nAbout the project: `,
    )
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
    window.setTimeout(() => (form.elements.namedItem('name') as HTMLInputElement | null)?.focus({ preventScroll: true }), 700)
  }

  return (
    <div className="est">
      <div className="est-controls">
        <fieldset className="est-group">
          <legend>What are you building?</legend>
          <div className="est-opts">
            {estimator.types.map(t => (
              <label key={t.id} className={`est-opt${type === t.id ? ' on' : ''}`}>
                <input type="radio" name="est-type" checked={type === t.id} onChange={() => setType(t.id)} />
                {t.label}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="est-group">
          <legend>How big is it?</legend>
          <div className="est-opts est-scopes">
            {estimator.scopes.map(s => (
              <label key={s.id} className={`est-opt${scope === s.id ? ' on' : ''}`}>
                <input type="radio" name="est-scope" checked={scope === s.id} onChange={() => setScope(s.id)} />
                <span>{s.label}</span>
                <small>{s.hint}</small>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="est-group">
          <legend>Anything extra?</legend>
          <div className="est-opts">
            {estimator.extras.map(e => (
              <label key={e.id} className={`est-opt${extras.includes(e.id) ? ' on' : ''}`}>
                <input type="checkbox" checked={extras.includes(e.id)} onChange={() => toggle(e.id)} />
                {e.label}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <aside className="est-result" aria-live="polite">
        <div className="est-kicker">Ballpark timeline</div>
        <div className="est-big">{label}</div>
        <p className="est-note">
          A rough guide from typical projects, not a quote. We confirm scope, team and cost on a free discovery call.
        </p>
        <ul className="est-sum">
          <li>{result.t.label}</li>
          <li>{result.s.label}</li>
          {extras.length > 0 && <li>+{extras.length} extra{extras.length > 1 ? 's' : ''}</li>}
        </ul>
        <button type="button" className="btn-primary est-cta" onClick={sendToTeam}>
          Send this to our team
          <span className="icon-circle">
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
          </span>
        </button>
      </aside>
    </div>
  )
}
