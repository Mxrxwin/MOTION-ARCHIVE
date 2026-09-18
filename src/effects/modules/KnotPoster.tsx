'use client'
import { useEffect, useRef } from 'react'
import { knot } from './knot'
export default function KnotPoster() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current!,
      ctx = canvas.getContext('2d')!
    const { position: p } = knot(134, 420)
    for (let i = 0; i < p.length; i += 3) {
      ctx.fillStyle = 'rgba(241,244,246,' + (0.49 + p[i + 2] * 0.45) + ')'
      ctx.fillRect(600 + 510 * p[i], 600 - 510 * p[i + 1], 2, 2)
    }
  }, [])
  return (
    <canvas
      ref={ref}
      aria-hidden
      width="1200"
      height="1200"
      style={{ width: '100%', height: '100%', objectFit: 'contain' }}
    />
  )
}
