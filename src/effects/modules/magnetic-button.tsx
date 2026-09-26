'use client'
import { useRef, type ReactNode } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
gsap.registerPlugin(useGSAP)
type Props = {
  strength?: number
  damping?: number
  color?: string
  paused?: boolean
  children?: ReactNode
}
export default function MagneticButton({
  strength = 0.36,
  damping = 0.5,
  color = '#c7ff43',
  paused,
  children = 'Hover me ↗',
}: Props) {
  const area = useRef<HTMLDivElement>(null)
  useGSAP(
    () => {
      if (paused) return
      const el = area.current!
      const opts = { duration: damping, ease: 'power3.out' }
      const x = gsap.quickTo(el.firstElementChild, 'x', opts)
      const y = gsap.quickTo(el.firstElementChild, 'y', opts)
      function move(e: PointerEvent) {
        const rect = el.getBoundingClientRect()
        x((e.clientX - rect.left - rect.width / 2) * strength)
        y((e.clientY - rect.top - rect.height / 2) * strength)
      }
      function reset() {
        x(0)
        y(0)
      }
      el.addEventListener('pointermove', move)
      el.addEventListener('pointerleave', reset)
      return () => {
        el.removeEventListener('pointermove', move)
        el.removeEventListener('pointerleave', reset)
      }
    },
    { scope: area, dependencies: [paused, strength, damping], revertOnUpdate: true },
  )
  return (
    <div ref={area} style={{ width: '100%', height: '100%', display: 'grid', placeItems: 'center' }}>
      <span
        style={{
          background: color,
          color: '#08090a',
          padding: '14px 24px',
          borderRadius: 3,
          fontWeight: 550,
          letterSpacing: '-.03em',
        }}
      >
        {children}
      </span>
    </div>
  )
}
