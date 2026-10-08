'use client'
import { Surface } from './Surface'
export default function AsciiRenderer({ paused = false, speed = 1, color = '#c7ff43' }) {
  return (
    <Surface
      paused={paused}
      draw={({ ctx, w, h, x, y, time }) => {
        const chars = ' .:-=+*#%@'
        ctx.font = '11px monospace'
        ctx.fillStyle = color
        for (let i = 0; i < w; i += 8)
          for (let j = 0; j < h; j += 11) {
            const d = Math.hypot(i - x, j - y)
            const light =
              0.5 + 0.5 * Math.sin(d * 0.064 + Math.cos(i * 0.035 + time * speed) * 2 - time * speed)
            ctx.fillText(chars[Math.floor(light * 9)], i, j)
          }
      }}
    />
  )
}
