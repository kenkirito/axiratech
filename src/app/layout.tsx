import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

// Self-hosted at build time: no render-blocking request to Google, no layout shift.
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })

const title = 'AxiraTech — Software Development Agency'
const description =
  'AxiraTech is a full-spectrum software development agency creating scalable web platforms, AI-powered tools, and enterprise solutions.'

export const metadata: Metadata = {
  metadataBase: new URL('https://axiratech.in'),
  title,
  description,
  openGraph: { title, description, url: '/', siteName: 'AxiraTech', type: 'website' },
  twitter: { card: 'summary_large_image', title, description },
}

export const viewport: Viewport = {
  themeColor: '#070b14',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable}`} data-theme="dark" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  )
}
