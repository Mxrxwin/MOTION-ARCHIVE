'use client'
import { useRef, useEffect } from 'react'
const text = 'DECODE'
export default function Scramble({ paused = false, speed = 1, color = '#c7ff43' }) {
  const label = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const span = label.current!
    if (paused) return
    let i = 0
    const interval = setInterval(() => {
      const n = i++ % 48
      span.textContent = [...text]
        .map((letter, j) => (j < n / 4 ? letter : '01<>#%/+*?'[(n * 7 + j * 3) % 10]))
        .join('')
    }, 65 / speed)
    return () => {
      clearInterval(interval)
      span.textContent = text
    }
  }, [speed, paused])
  return (
    <div style={{ height: '100%', containerType: 'size', display: 'grid', placeItems: 'center' }}>
      <span
        role="img"
        aria-label={text}
        ref={label}
        style={{ font: 'min(18cqw,45cqh) monospace', color }}
      >
        {text}
      </span>
    </div>
  )
}
