import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'

// Self-hosted at build time: no render-blocking request to Google, no layout shift.
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  weight: ['600', '700'],
  display: 'swap',
})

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

const THEME_INIT = `try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}`

export const viewport: Viewport = {
  themeColor: '#10232A',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`} data-theme="dark" suppressHydrationWarning>
      <head>
        {/* Runs before first paint so a saved light theme never flashes dark. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
