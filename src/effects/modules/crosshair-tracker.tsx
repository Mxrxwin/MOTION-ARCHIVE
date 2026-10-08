'use client'
import { Surface } from './Surface'
export default function Tracker({ paused = false, dashed = true, color = '#c7ff43' }) {
  return (
    <Surface
      paused={paused}
      draw={({ ctx, w, h, x, y }) => {
        ctx.strokeStyle = color
        ctx.lineWidth = 1
        ctx.setLineDash(dashed ? [4, 5] : [])
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, h)
        ctx.moveTo(0, y)
        ctx.lineTo(w, y)
        ctx.stroke()
        ctx.fillStyle = color
        ctx.fillRect(x - 3, y - 3, 6, 6)
        ctx.font = '12px monospace'
        ctx.fillText(
          Math.round(x) + ' × ' + Math.round(y),
          Math.min(w - 80, x + 12),
          Math.max(16, y - 8),
        )
      }}
    />
  )
}
