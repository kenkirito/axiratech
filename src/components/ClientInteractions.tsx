'use client'

import React, { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'

// Three.js (~500 KB) lives in its own chunk and is only fetched once the page is idle.
const Scene3D = dynamic(() => import('./Scene3D'), { ssr: false })

const SEND_ICON =
  '<svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>'

export default function ClientInteractions() {
  const [show3d, setShow3d] = useState(false)

  // ──────────────── DEFER 3D UNTIL IDLE ────────────────
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true
    if (reduce || saveData) return

    const go = () => setShow3d(true)
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number
      cancelIdleCallback?: (h: number) => void
    }
    let handle: number
    const run = () => {
      handle = w.requestIdleCallback ? w.requestIdleCallback(go, { timeout: 1500 }) : window.setTimeout(go, 300)
    }
    if (document.readyState === 'complete') run()
    else window.addEventListener('load', run, { once: true })
    return () => {
      window.removeEventListener('load', run)
      if (w.cancelIdleCallback) w.cancelIdleCallback(handle)
      else clearTimeout(handle)
    }
  }, [])

  useEffect(() => {
    const cleanups: Array<() => void> = []
    const on = (
      el: Element | Document | Window | null,
      type: string,
      fn: EventListenerOrEventListenerObject,
      opts?: AddEventListenerOptions,
    ) => {
      if (!el) return
      el.addEventListener(type, fn, opts)
      cleanups.push(() => el.removeEventListener(type, fn, opts))
    }

    // ──────────────── CURSOR (mouse devices only) ────────────────
    if (window.matchMedia('(pointer: fine)').matches) {
      const cur = document.getElementById('cur')
      const ring = document.getElementById('cur-ring')
      let mx = 0, my = 0, rx = 0, ry = 0
      on(document, 'mousemove', ((e: MouseEvent) => {
        mx = e.clientX; my = e.clientY
        if (cur) { cur.style.left = mx + 'px'; cur.style.top = my + 'px' }
      }) as EventListener, { passive: true })

      let cursorRaf = 0
      const tickCursor = () => {
        rx += (mx - rx) * 0.11
        ry += (my - ry) * 0.11
        if (ring) { ring.style.left = rx + 'px'; ring.style.top = ry + 'px' }
        cursorRaf = requestAnimationFrame(tickCursor)
      }
      const startCursor = () => { if (!cursorRaf) tickCursor() }
      const stopCursor = () => { cancelAnimationFrame(cursorRaf); cursorRaf = 0 }
      on(document, 'visibilitychange', () => (document.hidden ? stopCursor() : startCursor()))
      startCursor()
      cleanups.push(stopCursor)

      const onEnter = () => {
        if (!cur || !ring) return
        cur.style.transform = 'translate(-50%,-50%) scale(2.5)'
        cur.style.background = '#D3C3B9'
        ring.style.width = '56px'; ring.style.height = '56px'
        ring.style.borderColor = 'rgba(211,195,185,.5)'
      }
      const onLeave = () => {
        if (!cur || !ring) return
        cur.style.transform = 'translate(-50%,-50%) scale(1)'
        cur.style.background = ''
        ring.style.width = '38px'; ring.style.height = '38px'
        ring.style.borderColor = ''
      }
      document.querySelectorAll('a, button, .proj-card, .svc-card, .mini-card').forEach(el => {
        on(el, 'mouseenter', onEnter)
        on(el, 'mouseleave', onLeave)
      })
    }

    // ──────────────── NAV SCROLL ────────────────
    const nav = document.getElementById('nav')
    on(window, 'scroll', () => nav?.classList.toggle('scrolled', window.scrollY > 20), { passive: true })

    // ──────────────── FADE-IN OBSERVER ────────────────
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('vis'); io.unobserve(e.target) }
      })
    }, { threshold: 0.12 })
    document.querySelectorAll('.fi').forEach(el => io.observe(el))
    cleanups.push(() => io.disconnect())

    // ──────────────── COUNTER ANIMATION ────────────────
    const timers: number[] = []
    const cio = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return
        const el = e.target as HTMLElement
        const target = parseInt(el.dataset.t || '0')
        let v = 0
        const step = target / 55
        const timer = window.setInterval(() => {
          v = Math.min(v + step, target)
          el.textContent = Math.floor(v) + '+'
          if (v >= target) clearInterval(timer)
        }, 22)
        timers.push(timer)
        cio.unobserve(el)
      })
    }, { threshold: 0.6 })
    document.querySelectorAll('.stat-num').forEach(el => cio.observe(el))
    cleanups.push(() => { cio.disconnect(); timers.forEach(clearInterval) })

    // ──────────────── 3D CARD TILT (mouse devices only) ────────────────
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      const addTilt = (selector: string, maxRot: number) => {
        document.querySelectorAll<HTMLElement>(selector).forEach(c => {
          on(c, 'mousemove', ((ev: MouseEvent) => {
            const r = c.getBoundingClientRect()
            const x = (ev.clientX - r.left - r.width / 2) / (r.width / 2)
            const y = (ev.clientY - r.top - r.height / 2) / (r.height / 2)
            c.style.transform = `perspective(1200px) rotateX(${-y * maxRot}deg) rotateY(${x * maxRot}deg) translateY(-8px)`
          }) as EventListener, { passive: true })
          on(c, 'mouseleave', () => {
            c.style.transform = 'perspective(1200px) rotateX(0) rotateY(0) translateY(0)'
          })
        })
      }
      addTilt('.svc-card', 8)
      addTilt('.proj-card', 5)
      addTilt('.proc-card', 4)
      addTilt('.testi-card', 3)
    }

    // ──────────────── FORM ────────────────
    const form = document.getElementById('contactForm') as HTMLFormElement | null
    let formTimer = 0
    on(form, 'submit', (async (e: Event) => {
      e.preventDefault()
      const btn = document.getElementById('submitBtn') as HTMLButtonElement | null
      if (!form || !btn) return

      const data = Object.fromEntries(new FormData(form))
      const reset = (ms: number) => {
        formTimer = window.setTimeout(() => {
          btn.innerHTML = 'Send Message <div class="icon-circle">' + SEND_ICON + '</div>'
          btn.style.background = ''
          btn.disabled = false
        }, ms)
      }
      btn.textContent = 'Sending…'
      btn.disabled = true

      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: data.name, email: data.email, service: data.service, message: data.message }),
        })
        if (!res.ok) throw new Error('Server error')
        btn.textContent = "✓ Message Sent! We'll be in touch soon."
        btn.style.background = 'linear-gradient(135deg, #10b981, #06b6d4)'
        form.reset()
        reset(4000)
      } catch {
        btn.textContent = '✕ Failed to send. Try again.'
        btn.style.background = '#ef4444'
        reset(3000)
      }
    }) as EventListener)
    cleanups.push(() => clearTimeout(formTimer))

    // ──────────────── ACTIVE NAV LINK ────────────────
    const sio = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return
        document.querySelectorAll<HTMLElement>('.nav-links a').forEach(a => {
          a.style.color = a.getAttribute('href') === '#' + entry.target.id ? 'var(--purple)' : ''
        })
      })
    }, { threshold: 0.4 })
    document.querySelectorAll('section[id]').forEach(s => sio.observe(s))
    cleanups.push(() => sio.disconnect())

    // ──────────────── MOBILE MENU ────────────────
    // Listeners are registered through `on` so React Strict Mode's mount/unmount/mount
    // doesn't leave a duplicate handler that toggles the menu open and straight back shut.
    const hamburger = document.getElementById('hamburger')
    const navMenu = document.getElementById('nav-menu')
    const setMenu = (open: boolean) => {
      hamburger?.classList.toggle('active', open)
      navMenu?.classList.toggle('active', open)
      hamburger?.setAttribute('aria-expanded', String(open))
    }
    on(hamburger, 'click', () => setMenu(!navMenu?.classList.contains('active')))
    document.querySelectorAll('#nav-menu a').forEach(a => on(a, 'click', () => setMenu(false)))
    on(document, 'keydown', ((e: KeyboardEvent) => { if (e.key === 'Escape') setMenu(false) }) as EventListener)

    return () => cleanups.forEach(fn => fn())
  }, [])

  return (
    <>
      <div id="cur"></div>
      <div id="cur-ring"></div>
      <canvas id="canvas" aria-hidden="true"></canvas>
      {show3d && <Scene3D />}
    </>
  )
}
