import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

export const alt = 'AxiraTech — We build software that actually ships.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

/** Preview card shown when the site is shared on LinkedIn, WhatsApp, X, etc. */
export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), 'public/logo-mark.png'), 'base64')
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: 'linear-gradient(135deg, #070b14, #0d1a33)', color: '#eef3fa' }}>
        <div style={{ display: 'flex', alignItems: 'center', fontSize: 40 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`data:image/png;base64,${logo}`} width={72} height={72} alt="" style={{ marginRight: 20 }} />
          AxiraTech
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 88, lineHeight: 1.1, letterSpacing: -3 }}>
          <span>We build software</span>
          <span style={{ color: '#a5c6ea' }}>that actually ships.</span>
        </div>
        <div style={{ display: 'flex', fontSize: 30, color: '#9babc4' }}>Web platforms · AI tools · Enterprise systems</div>
      </div>
    ),
    size,
  )
}
