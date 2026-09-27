'use client'
import { Surface } from './Surface'
export default function DotGrid({
  paused = false,
  radius = 95,
  intensity = 1.7,
  color = '#eef1f3',
  spacing = 13,
}) {
  return (
    <Surface
      paused={paused}
      draw={({ ctx, w, h, x, y }) => {
        ctx.fillStyle = color
        for (let a = (w % spacing) / 2; a < w; a += spacing)
          for (let b = (h % spacing) / 2; b < h; b += spacing) {
            const dx = a - x,
              dy = b - y
            const force = Math.exp(-(dx * dx + dy * dy) / (radius * radius)) * intensity
            ctx.beginPath()
            ctx.arc(a + dx * force, b + dy * force, 1.1 + force * 0.5, 0, Math.PI * 2)
            ctx.fill()
          }
      }}
    />
  )
}
