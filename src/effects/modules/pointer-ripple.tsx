'use client'
import { Surface } from './Surface'
export default function Ripple({ paused = false, speed = 1, color = '#c7ff43' }) {
  return (
    <Surface
      paused={paused}
      draw={({ ctx, w, h, x, y, time, tap }) => {
        ctx.strokeStyle = color
        for (let i = 0; i < 9; i++) {
          const phase = ((time - tap) * speed * 0.36 + i / 9) % 1
          ctx.globalAlpha = 1 - phase
          ctx.lineWidth = 1 + 4 * phase
          ctx.beginPath()
          ctx.arc(x, y, phase * Math.hypot(w, h) * 0.55, 0, 2 * Math.PI)
          ctx.stroke()
        }
      }}
    />
  )
}
