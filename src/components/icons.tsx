import type { ReactNode } from 'react'

const base = {
  width: 28,
  height: 28,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
}

export const serviceIcons: Record<string, ReactNode> = {
  web: (
    <svg {...base}>
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <path d="M3 9h18" />
      <path d="M7 6.5h.01M10 6.5h.01" />
      <path d="M9.5 14l-2 1.5 2 1.5M14.5 14l2 1.5-2 1.5" />
    </svg>
  ),
  mobile: (
    <svg {...base}>
      <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
      <path d="M11 18.5h2" />
    </svg>
  ),
  ai: (
    <svg {...base}>
      <path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8L12 3z" />
      <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z" />
      <path d="M5 16l.6 1.6L7 18l-1.4.4L5 20l-.6-1.6L3 18l1.4-.4L5 16z" />
    </svg>
  ),
  cloud: (
    <svg {...base}>
      <path d="M7 18a4.5 4.5 0 01-.6-8.96A6 6 0 0117.7 8.6 4.8 4.8 0 0117 18H7z" />
      <path d="M9.5 14.5L12 12l2.5 2.5M12 12v6" />
    </svg>
  ),
  design: (
    <svg {...base}>
      <path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 013 3L8 19l-4 1z" />
      <path d="M14.5 6.5l3 3" />
    </svg>
  ),
  api: (
    <svg {...base}>
      <path d="M9 7V4M15 7V4M7 7h10v4a5 5 0 01-10 0V7z" />
      <path d="M12 16v4" />
    </svg>
  ),
}

export const uiIcons = {
  speed: <svg {...base}><path d="M13 2.5L4.5 13.5H11l-1 8 8.5-11H12l1-8z" /></svg>,
  lock: <svg {...base}><rect x="5" y="10.5" width="14" height="10" rx="2.5" /><path d="M8 10.5V7.5a4 4 0 018 0v3M12 14.5v2" /></svg>,
  scale: <svg {...base}><path d="M3 17l6-6 4 4 8-8" /><path d="M15 7h6v6" /></svg>,
  support: <svg {...base}><path d="M4 14v-2a8 8 0 0116 0v2" /><rect x="3" y="13.5" width="4" height="6" rx="1.5" /><rect x="17" y="13.5" width="4" height="6" rx="1.5" /></svg>,
  mail: <svg {...base}><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="M4 7.5l8 6 8-6" /></svg>,
  calendar: <svg {...base}><rect x="3.5" y="5" width="17" height="15.5" rx="2.5" /><path d="M3.5 10h17M8 3v4M16 3v4" /></svg>,
  pin: <svg {...base}><path d="M12 21.5s7-6.2 7-11.5a7 7 0 00-14 0c0 5.3 7 11.5 7 11.5z" /><circle cx="12" cy="10" r="2.5" /></svg>,
}

export const ArrowRight = () => (
  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
)

export const ArrowUpRight = () => (
  <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
    <path d="M7 17L17 7M17 7H7M17 7v10" />
  </svg>
)
