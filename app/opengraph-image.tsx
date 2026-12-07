import { ImageResponse } from 'next/og'

export const dynamic = 'force-static'

export const alt = 'Nicola Ibrahim | Software Engineer'
export const size = {
  width: 1200,
  height: 630,
}

export const contentType = 'image/png'

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#060a12',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'sans-serif',
          border: '10px solid #111b28',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 40,
            left: 40,
            width: 80,
            height: 80,
            borderRadius: '50%',
            background: 'rgba(140, 181, 197, 0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 40,
            color: '#fff',
            fontWeight: 900,
            border: '2px solid #8cb5c5',
          }}
        >
          NI
        </div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              fontSize: 72,
              fontWeight: 900,
              color: '#f2f4f7',
              marginBottom: 20,
              letterSpacing: '-0.05em',
            }}
          >
            Nicola Ibrahim
          </div>
          <div
            style={{
              fontSize: 32,
              fontWeight: 500,
              color: '#a8b5c4',
              textTransform: 'uppercase',
              letterSpacing: '0.2em',
            }}
          >
            Software Engineer
          </div>
        </div>
        <div
          style={{
            position: 'absolute',
            bottom: 40,
            right: 40,
            fontSize: 24,
            color: '#8cb5c5',
            fontWeight: 700,
          }}
        >
          nicola-ibrahim.github.io
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
