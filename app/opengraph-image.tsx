import { ImageResponse } from 'next/og'
import { join } from 'node:path'
import { readFile } from 'node:fs/promises'
import { profile } from '@/content/profile'

export const alt = `${profile.name}, ${profile.role}`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
  const avatar = await readFile(join(process.cwd(), 'public/images/avatar.png'), 'base64')
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        padding: 80,
        background: 'radial-gradient(circle at 80% 20%, #2a1a5e 0%, #070a12 60%)',
        color: '#e7ecf5',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -2 }}>{profile.name}</div>
        <div style={{ fontSize: 44, color: '#e2b65c', marginTop: 12 }}>{profile.role}</div>
        <div style={{ fontSize: 30, color: '#b4bfd3', marginTop: 28, maxWidth: 680 }}>
          {profile.focus}
        </div>
        <div style={{ fontSize: 24, color: '#8a96ad', marginTop: 40 }}>
          {profile.clients.slice(0, 4).join('  ·  ')}
        </div>
      </div>
      <img src={`data:image/png;base64,${avatar}`} height={440} alt="" />
    </div>,
    size,
  )
}
