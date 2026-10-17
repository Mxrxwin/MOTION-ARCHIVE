'use client'
import { GlyphField, type PrintOptions } from './GlyphField'
export default function Helix({ color = '#c7ff43', ...props }: PrintOptions) {
  return (
    <GlyphField
      {...props}
      color={color}
      sample={(u, v, { time, mx, my }) => {
        const y = v + u * my * 0.27
        const phase = 4.8 * u + time * 1.4 + mx * 2
        const axis = 0.56 * Math.sin(phase)
        const depth = Math.cos(phase)
        const first = Math.abs(y - axis) / (1 + Math.abs(depth))
        const second = Math.abs(y + axis) / (1 + Math.abs(depth))
        const a = (1 - first / 0.14) * (0.68 + 0.4 * depth)
        const b = (1 - second / 0.14) * (0.68 - 0.4 * depth)
        const crossbar = Math.abs(y) < Math.abs(axis) && Math.cos(48 * u + time * 1.4) > 0.42 ? 0.45 : 0
        return Math.max(a, b, crossbar)
      }}
    />
  )
}
