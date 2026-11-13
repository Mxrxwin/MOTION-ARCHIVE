import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { createElement as h } from 'react'

export const dynamic = 'force-static'

export async function GET() {
  const wave = await readFile(process.cwd() + '/public/posters/particle-tide.jpg')
  return new ImageResponse(
    h(
      'div',
      {
        style: {
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          height: '100%',
          background: '#08090a',
          color: '#f2f2f0',
          padding: '65px',
        },
      },
      h('img', {
        width: 1200,
        height: 730,
        src: 'data:image/jpeg;base64,' + wave.toString('base64'),
        style: { position: 'absolute', top: 142, left: 0 },
      }),
      h(
        'div',
        { style: { fontSize: 28, color: '#c7ff43', letterSpacing: 3 } },
        'REACT  /  THREE.JS  /  GSAP  /  GLSL',
      ),
      h('div', { style: { fontSize: 130, letterSpacing: -8, marginTop: 14 } }, 'Motion Archive'),
    ),
    { width: 1200, height: 630 },
  )
}
