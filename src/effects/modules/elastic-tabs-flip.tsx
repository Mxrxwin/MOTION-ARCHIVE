'use client'
import { useRef, useState } from 'react'
import { gsap } from 'gsap'
import { Flip } from 'gsap/Flip'
import { useGSAP } from '@gsap/react'
gsap.registerPlugin(Flip, useGSAP)
export default function ElasticTabs({ paused = false, color = '#c7ff43', speed = 1 }) {
  const root = useRef<HTMLDivElement>(null)
  const marker = useRef<HTMLDivElement>(null)
  const [active, select] = useState(0)
  const { contextSafe } = useGSAP({ scope: root })
  const choose = (index: number) =>
    contextSafe(() => {
      const el = marker.current!
      const state = Flip.getState(el)
      el.style.left = (index * 100) / 3 + '%'
      if (!paused) Flip.from(state, { duration: 0.75 / speed, ease: 'elastic.out(1,.55)' })
      select(index)
    })()
  return (
    <div ref={root} style={{ height: '100%', display: 'grid', placeItems: 'center' }}>
      <div
        role="group"
        aria-label="Layout"
        style={{
          display: 'flex',
          position: 'relative',
          width: '85%',
          maxWidth: 400,
          border: '1px solid #555',
        }}
      >
        <div
          ref={marker}
          style={{ position: 'absolute', background: color, inset: '0 auto 0 0', width: '33.333%' }}
        />
        {['Grid', 'List', 'Stack'].map((name, i) => (
          <button
            key={name}
            aria-pressed={active === i}
            onClick={() => choose(i)}
            style={{
              position: 'relative',
              width: '33.333%',
              fontSize: 14,
              padding: '12px 0',
              color: i === active ? '#08090a' : '#eee',
              border: 0,
              background: 'none',
              cursor: 'pointer',
            }}
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  )
}
