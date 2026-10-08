'use client'
import { Surface } from './Surface'
import { useRef } from 'react'
export default function Trail({ paused = false, speed = 1, radius = 8, color = '#c7ff43' }) {
  const history = useRef<{ x: number; y: number; born: number }[]>([])
  return (
    <Surface
      paused={paused}
      draw={({ ctx, x, y, time }) => {
        const points = history.current
        points.push({ x, y, born: time })
        while (points.length && time - points[0].born > 1 / speed) points.shift()
        ctx.fillStyle = color
        for (const point of points) {
          const age = (time - point.born) * speed
          ctx.globalAlpha = 1 - age
          ctx.beginPath()
          ctx.arc(
            point.x + age * 25,
            point.y - age * 45,
            Math.max(1, radius * (1 - age)),
            0,
            Math.PI * 2,
          )
          ctx.fill()
        }
      }}
    />
  )
}
