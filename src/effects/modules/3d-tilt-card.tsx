'use client'
import { useRef } from 'react'
export default function TiltCard({ intensity = 24, color = '#eaeef2', paused = false }) {
  const card = useRef<HTMLDivElement>(null)
  function tilt(x: number, y: number) {
    if (paused) return
    const el = card.current!
    el.style.transform =
      'perspective(540px) rotateX(' + -y * intensity + 'deg) rotateY(' + x * intensity + 'deg)'
    el.style.setProperty('--spot', 50 + x * 50 + '% ' + (50 + y * 50) + '%')
  }
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'grid',
        placeItems: 'center',
        containerType: 'size',
      }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        tilt((2 * (e.clientX - r.left)) / r.width - 1, (2 * (e.clientY - r.top)) / r.height - 1)
      }}
      onPointerLeave={() => tilt(0, 0)}
    >
      <div
        ref={card}
        style={{
          width: 'min(68cqw,110cqh)',
          aspectRatio: 1.6,
          padding: '5%',
          display: 'flex',
          alignItems: 'end',
          justifyContent: 'space-between',
          background:
            'radial-gradient(circle at var(--spot,20% 5%),white, transparent 60%), repeating-radial-gradient(ellipse at bottom right,' +
            color +
            ' 0 2px,#555 2.4px 2.9px)',
          color: '#090909',
          borderRadius: 5,
          boxShadow: '0 18px 35px #0006',
          transition: 'transform .24s ease-out',
          fontWeight: 700,
          fontSize: 'min(9cqw,14cqh)',
          letterSpacing: '-.08em',
          lineHeight: 1,
        }}
      >
        Axis <span>✳</span>
      </div>
    </div>
  )
}
