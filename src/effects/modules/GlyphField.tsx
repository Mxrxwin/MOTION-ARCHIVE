'use client'
import { Surface } from './Surface'

export type PrintOptions = { paused?: boolean; speed?: number; size?: number; color?: string }
type Scene = { time: number; mx: number; my: number }
type Props = PrintOptions & { sample: (u: number, v: number, scene: Scene) => number }

const ramp = ' .:;i+ox%@#'
export function GlyphField({ paused = false, speed = 1, size = 8, color, sample }: Props) {
  return (
    <Surface
      paused={paused}
      draw={({ ctx, w, h, x, y, time }) => {
        const scene = { time: time * speed, mx: (2 * x) / w - 1, my: (2 * y) / h - 1 }
        const scale = Math.min(w / 3.6, h / 2)
        const height = Math.max(size * Math.min(1, h / 260), h / 100, w / 290)
        const width = height * 0.64
        ctx.font = 'bold ' + height + 'px monospace'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillStyle = color ?? '#eee'
        for (let j = -Math.floor(h / 2 / height); j <= h / 2 / height; j++) {
          for (let i = -Math.floor(w / 2 / width); i <= w / 2 / width; i++) {
            const value = sample((i * width) / scale, (j * height) / scale, scene)
            if (value <= 0) continue
            ctx.globalAlpha = Math.min(1, 0.32 + value)
            ctx.fillText(
              ramp[Math.min(ramp.length - 1, 1 + Math.floor(value * 10))],
              w / 2 + i * width,
              h / 2 + j * height,
            )
          }
        }
      }}
    />
  )
}
