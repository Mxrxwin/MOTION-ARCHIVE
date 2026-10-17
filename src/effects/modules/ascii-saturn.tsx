'use client'
import { GlyphField, type PrintOptions } from './GlyphField'

export default function Saturn({ color = '#ffcf94', ...props }: PrintOptions) {
  return (
    <GlyphField
      {...props}
      color={color}
      sample={(u, v, { mx, my, time }) => {
        const tilt = 0.37 + mx * 0.16
        const x = u * Math.cos(tilt) - v * Math.sin(tilt)
        const y = u * Math.sin(tilt) + v * Math.cos(tilt)
        const slope = 0.26 + 0.1 * my + 0.055 * Math.sin(time * 0.7)
        const ring = Math.hypot(x, y / slope)
        const r2 = x * x + y * y
        if ((y > 0 || r2 > 0.49) && ring > 0.88 && ring < 1.76) {
          if (ring > 1.38 && ring < 1.46) return 0
          const shadow = y < 0 && x > 0.1 && Math.abs(x + (y / slope) * 0.65) < 0.63 ? 0.18 : 1
          return (
            shadow *
            (0.54 +
              0.24 * Math.sin(85 * ring) +
              0.15 * Math.sin(32 * ring - time) +
              0.05 * Math.cos(time + x * 4))
          )
        }
        if (r2 > 0.49) return 0
        const z = Math.sqrt(0.49 - r2)
        const lat = y + z * slope
        const light = Math.max(0, (z - x * 0.7 - y * 0.55) * 1.25)
        const stripes =
          0.82 + 0.21 * Math.sin(39 * lat + 0.5 * Math.sin(x * 4 + time)) + 0.12 * Math.cos(74 * lat)
        return 0.06 + light * stripes * (lat > 0.02 && lat < 0.115 ? 0.48 : 1)
      }}
    />
  )
}
