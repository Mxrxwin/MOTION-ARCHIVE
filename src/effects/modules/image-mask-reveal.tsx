'use client'
import { useRef } from 'react'
export default function Mask({ paused = false, color = '#c7ff43', radius = 80 }) {
  const layer = useRef<HTMLDivElement>(null)
  return (
    <div
      onPointerMove={(e) => {
        if (paused) return
        const r = e.currentTarget.getBoundingClientRect()
        layer.current!.style.setProperty(
          '--center',
          e.clientX - r.left + 'px ' + (e.clientY - r.top) + 'px',
        )
      }}
      style={{ height: '100%', background: 'repeating-linear-gradient(115deg,#111 0 6px,#333 6px 7px)' }}
    >
      <div
        ref={layer}
        style={{
          height: '100%',
          clipPath: 'circle(' + radius + 'px at var(--center,50% 50%))',
          background:
            'repeating-radial-gradient(ellipse at 45% 130%,' + color + ' 0 6px,#08090a 7px 10px)',
          transition: 'clip-path .18s ease-out',
        }}
      />
    </div>
  )
}
