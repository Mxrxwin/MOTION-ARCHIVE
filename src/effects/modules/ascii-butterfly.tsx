'use client'
import { GlyphField, type PrintOptions } from './GlyphField'
export default function Butterfly({ color = '#b5f9ec', ...props }: PrintOptions) {
  return (
    <GlyphField
      {...props}
      color={color}
      sample={(u, v, { time, mx, my }) => {
        const flap = 0.79 + 0.21 * Math.cos(3 * time)
        const x = Math.abs(u) / (flap * (1 + mx * Math.sign(u) * 0.13))
        const y = 1.17 * v + 0.09 * my - 0.07 * Math.sin(time * 2 + x * 2)
        if (Math.abs(u) < 0.056 * (1 - y * y * 2.2) && Math.abs(y) < 0.62) return 0.76
        if (y < -0.3 && y > -0.8 && Math.abs(x - 1.6 * (y + 0.3) ** 2) < 0.018) return 0.63
        const a = Math.atan2(y, x)
        const r = Math.hypot(y, x)
        const edge =
          Math.max(1.6 * Math.exp(-3.1 * (a + 0.46) ** 2), 1.16 * Math.exp(-4.4 * (a - 0.66) ** 2)) *
          (0.97 + 0.03 * Math.cos(28 * a))
        const d = r / edge
        if (d >= 1 || x < 0.055) return 0
        const eye = Math.hypot(x - 1.09, (y + 0.49) * 1.4)
        if (eye < 0.195) return 0.56 + 0.41 * Math.cos(eye * 33)
        if (d > 0.93) return 0.89
        if (d > 0.79) return Math.cos(36 * a) > 0.36 ? 0.92 : 0.09
        const veins = Math.pow(Math.abs(Math.sin(a * 9 + d * 1.8)), 0.55)
        return 0.06 + veins * (0.29 + 0.57 * d + 0.18 * Math.sin(d * 21 - time * 2))
      }}
    />
  )
}
