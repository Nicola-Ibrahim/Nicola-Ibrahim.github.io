import { MetadataRoute } from 'next'

export const dynamic = 'force-static'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Nicola Ibrahim | Portfolio',
    short_name: 'N. Ibrahim',
    description: "Nicola Ibrahim's portfolio: backend projects, data and ML work, and the tools behind them.",
    start_url: '/',
    display: 'standalone',
    background_color: '#060a12',
    theme_color: '#060a12',
    icons: [
      {
        src: '/icon',
        sizes: '32x32',
        type: 'image/png',
      },
    ],
  }
}
