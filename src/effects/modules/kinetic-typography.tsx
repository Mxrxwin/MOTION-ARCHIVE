'use client'
import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
gsap.registerPlugin(useGSAP)
export default function Kinetic({ paused = false, speed = 1, color = '#eef1f3' }) {
  const root = useRef<HTMLDivElement>(null)
  useGSAP(
    () => {
      if (!paused)
        gsap.fromTo(
          'span',
          { yPercent: 104 },
          {
            yPercent: 0,
            duration: 0.72 / speed,
            ease: 'power3.out',
            repeat: -1,
            repeatDelay: 1.4 / speed,
            stagger: 0.06 / speed,
          },
        )
    },
    { scope: root, dependencies: [speed, paused], revertOnUpdate: true },
  )
  return (
    <div
      ref={root}
      style={{ height: '100%', display: 'grid', placeItems: 'center', containerType: 'size' }}
    >
      <div
        aria-label="Motion"
        style={{
          color,
          fontWeight: 550,
          display: 'flex',
          overflow: 'hidden',
          fontSize: 'min(24cqw,44cqh)',
          lineHeight: 1.12,
          letterSpacing: '-.08em',
        }}
      >
        {[...'Motion'].map((c, i) => (
          <span key={i} aria-hidden>
            {c}
          </span>
        ))}
      </div>
    </div>
  )
}
