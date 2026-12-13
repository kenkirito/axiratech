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
