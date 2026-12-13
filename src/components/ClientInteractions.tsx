'use client'

import React, { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'

// Three.js (~500 KB) lives in its own chunk and is only fetched once the page is idle.
const Scene3D = dynamic(() => import('./Scene3D'), { ssr: false })

const SEND_ICON =
  '<svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>'

type Grecaptcha = {
  ready: (cb: () => void) => void
  execute: (siteKey: string, opts: { action: string }) => Promise<string>
  render: (el: HTMLElement, opts: { sitekey: string; theme?: 'light' | 'dark' }) => number
  getResponse: (id?: number) => string
  reset: (id?: number) => void
}
declare global { interface Window { grecaptcha?: Grecaptcha } }

export type RecaptchaConfig = { siteKey: string; version: 'v2' | 'v3' } | null

export default function ClientInteractions({ recaptcha }: { recaptcha: RecaptchaConfig }) {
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

      const onEnter = () => { cur?.classList.add('hot'); ring?.classList.add('hot') }
      const onLeave = () => { cur?.classList.remove('hot'); ring?.classList.remove('hot') }
      document.querySelectorAll('a, button, label, .proj-card, .svc-card, .mini-card').forEach(el => {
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

    // ──────────────── FORM + reCAPTCHA ────────────────
    const form = document.getElementById('contactForm') as HTMLFormElement | null

    // Google's script is loaded only when the visitor nears the form, so it never costs first-load time.
    let rcReady: Promise<void> | null = null
    let widgetId: number | undefined
    const loadRecaptcha = (): Promise<void> => {
      if (!recaptcha) return Promise.resolve()
      if (rcReady) return rcReady
      rcReady = new Promise<void>((resolve, reject) => {
        const script = document.createElement('script')
        script.src =
          'https://www.google.com/recaptcha/api.js?render=' +
          (recaptcha.version === 'v3' ? encodeURIComponent(recaptcha.siteKey) : 'explicit')
        script.async = true
        script.onerror = () => { rcReady = null; reject(new Error('reCAPTCHA failed to load')) }
        script.onload = () => window.grecaptcha?.ready(() => {
          const box = document.getElementById('recaptcha-box')
          if (recaptcha.version === 'v2' && box && widgetId === undefined) {
            widgetId = window.grecaptcha!.render(box, {
              sitekey: recaptcha.siteKey,
              theme: document.documentElement.dataset.theme === 'light' ? 'light' : 'dark',
            })
          }
          resolve()
        })
        document.head.appendChild(script)
      })
      return rcReady
    }
    const contact = document.getElementById('contact')
    if (recaptcha && contact) {
      const rio = new IntersectionObserver(entries => {
        if (entries.some(e => e.isIntersecting)) { loadRecaptcha().catch(() => {}); rio.disconnect() }
      }, { rootMargin: '600px 0px' })
      rio.observe(contact)
      cleanups.push(() => rio.disconnect())
      on(form, 'focusin', () => { loadRecaptcha().catch(() => {}) }, { once: true })
    }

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
      const fail = (msg: string, ms = 3500) => {
        btn.textContent = msg
        btn.style.background = '#ef4444'
        btn.disabled = true
        reset(ms)
      }
      btn.textContent = 'Sending…'
      btn.disabled = true

      try {
        let captchaToken = ''
        if (recaptcha) {
          await loadRecaptcha()
          const g = window.grecaptcha!
          if (recaptcha.version === 'v3') {
            try {
              captchaToken = await g.execute(recaptcha.siteKey, { action: 'contact' })
            } catch (err) {
              // Almost always: this domain isn't in the reCAPTCHA key's allowed-domains list.
              console.error('reCAPTCHA could not issue a token. Add this domain (incl. localhost for dev) in the reCAPTCHA admin console.', err)
              if (process.env.NODE_ENV === 'production') return fail('✕ Security check failed. Please email us.', 5000)
              // In local dev the server tolerates a missing token, so you can still test the emails.
            }
          } else {
            captchaToken = g.getResponse(widgetId)
            if (!captchaToken) return fail('Please tick "I\'m not a robot" first.')
          }
        }

        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: data.name, email: data.email, service: data.service, message: data.message,
            website: data.website, // honeypot, should be empty
            captchaToken,
          }),
        })
        if (!res.ok) {
          const err = (await res.json().catch(() => ({}))) as { error?: string }
          return fail(res.status === 429 ? 'Too many attempts. Try again later.' : err.error?.startsWith('reCAPTCHA') ? '✕ Verification failed. Try again.' : '✕ Failed to send. Try again.')
        }
        btn.textContent = "✓ Message Sent! We'll be in touch soon."
        btn.style.background = 'linear-gradient(135deg, #10b981, #06b6d4)'
        form.reset()
        if (recaptcha?.version === 'v2') window.grecaptcha?.reset(widgetId)
        reset(4000)
      } catch {
        fail('✕ Failed to send. Try again.')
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
  }, [recaptcha])

  return (
    <>
      <div id="cur"></div>
      <div id="cur-ring"></div>
      <canvas id="canvas" aria-hidden="true"></canvas>
      {show3d && <Scene3D />}
    </>
  )
}
