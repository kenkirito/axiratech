'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { EMAIL, projects, sections } from '@/content/site'
import { applyTheme, currentTheme } from './ThemeToggle'

type Item = { id: string; group: string; label: string; hint?: string; run: () => void }

export default function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const [idx, setIdx] = useState(0)
  const [toast, setToast] = useState('')
  const input = useRef<HTMLInputElement>(null)
  const lastFocus = useRef<HTMLElement | null>(null)

  const close = useCallback(() => {
    setOpen(false)
    lastFocus.current?.focus?.()
  }, [])

  const items = useMemo<Item[]>(() => {
    const go = (id: string) => () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    return [
      { id: 'start', group: 'Actions', label: 'Start a project', hint: 'Contact form', run: go('contact') },
      {
        id: 'email', group: 'Actions', label: 'Copy email address', hint: EMAIL,
        run: async () => {
          try { await navigator.clipboard.writeText(EMAIL); setToast('Email copied') } catch { setToast(EMAIL) }
          window.setTimeout(() => setToast(''), 2200)
        },
      },
      { id: 'theme', group: 'Actions', label: 'Toggle light / dark theme', run: () => applyTheme(currentTheme() === 'dark' ? 'light' : 'dark') },
      ...sections.map(s => ({ id: `s-${s.id}`, group: 'Go to', label: s.label, run: go(s.id) })),
      ...projects.map(p => ({
        id: `p-${p.slug}`, group: 'Projects', label: p.title, hint: 'Open site ↗',
        run: () => { window.open(p.href, '_blank', 'noopener,noreferrer') },
      })),
    ]
  }, [])

  const results = useMemo(() => {
    const s = q.trim().toLowerCase()
    return s ? items.filter(i => (i.label + ' ' + i.group).toLowerCase().includes(s)) : items
  }, [items, q])

  useEffect(() => { setIdx(0) }, [q, open])

  // Global shortcut
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen(o => {
          if (!o) { lastFocus.current = document.activeElement as HTMLElement; setQ('') }
          return !o
        })
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => { if (open) requestAnimationFrame(() => input.current?.focus()) }, [open])

  // Lock page scroll while open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const run = (item?: Item) => {
    if (!item) return
    setOpen(false)
    item.run()
  }

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setIdx(i => Math.min(i + 1, results.length - 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setIdx(i => Math.max(i - 1, 0)) }
    else if (e.key === 'Enter') { e.preventDefault(); run(results[idx]) }
    else if (e.key === 'Escape') { e.preventDefault(); close() }
  }

  let lastGroup = ''
  return (
    <>
      <button
        type="button"
        className="cmdk-hint"
        aria-label="Open command menu"
        onClick={() => { lastFocus.current = document.activeElement as HTMLElement; setQ(''); setOpen(true) }}
      >
        <kbd>⌘</kbd><kbd>K</kbd>
      </button>

      {toast && <div className="cmdk-toast" role="status">{toast}</div>}

      {open && (
        <div className="cmdk-overlay" onMouseDown={e => { if (e.target === e.currentTarget) close() }}>
          <div className="cmdk" role="dialog" aria-modal="true" aria-label="Command menu">
            <input
              ref={input}
              className="cmdk-input"
              placeholder="Jump to a section, or run an action…"
              value={q}
              onChange={e => setQ(e.target.value)}
              onKeyDown={onInputKey}
              role="combobox"
              aria-expanded="true"
              aria-controls="cmdk-list"
              aria-activedescendant={results[idx] ? `cmdk-${results[idx].id}` : undefined}
            />
            <ul className="cmdk-list" id="cmdk-list" role="listbox">
              {results.length === 0 && <li className="cmdk-empty">No matches</li>}
              {results.map((r, i) => {
                const header = r.group !== lastGroup
                lastGroup = r.group
                return (
                  <li key={r.id} role="presentation">
                    {header && <div className="cmdk-group">{r.group}</div>}
                    <div
                      id={`cmdk-${r.id}`}
                      role="option"
                      aria-selected={i === idx}
                      className={`cmdk-item${i === idx ? ' on' : ''}`}
                      onMouseMove={() => setIdx(i)}
                      onClick={() => run(r)}
                    >
                      <span>{r.label}</span>
                      {r.hint && <small>{r.hint}</small>}
                    </div>
                  </li>
                )
              })}
            </ul>
            <div className="cmdk-foot"><span><kbd>↑</kbd><kbd>↓</kbd> navigate</span><span><kbd>↵</kbd> select</span><span><kbd>esc</kbd> close</span></div>
          </div>
        </div>
      )}
    </>
  )
}
