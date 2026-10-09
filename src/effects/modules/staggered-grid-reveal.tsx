'use client'
import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
gsap.registerPlugin(useGSAP)
export default function Stagger({ paused = false, speed = 1, color = '#c7ff43' }) {
  const root = useRef<HTMLDivElement>(null)
  useGSAP(
    () => {
      if (!paused)
        gsap.from('i', {
          scale: 0.04,
          rotation: 60,
          duration: 0.65 / speed,
          stagger: { grid: [6, 10], from: 'center', amount: 1 / speed },
          ease: 'power2.inOut',
          repeat: -1,
          repeatDelay: 0.5,
          yoyo: true,
        })
    },
    { scope: root, dependencies: [paused, speed], revertOnUpdate: true },
  )
  return (
    <div
      ref={root}
      style={{
        height: '100%',
        display: 'grid',
        gridTemplateColumns: 'repeat(10,1fr)',
        gap: 3,
        padding: 12,
      }}
    >
      {Array.from({ length: 60 }, (_, i) => (
        <i key={i} style={{ background: color, opacity: 0.25 + (i % 10) * 0.075 }} />
      ))}
    </div>
  )
}
