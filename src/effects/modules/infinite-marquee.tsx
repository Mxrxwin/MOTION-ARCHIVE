'use client'
import { useRef, useEffect, useState } from 'react'
export default function Marquee({ paused = false, speed = 1, color = '#c7ff43' }) {
  const track = useRef<HTMLDivElement>(null)
  const [hold, set] = useState(false)
  useEffect(() => {
    const animation = track.current!.animate(
      [{ transform: 'translateX(0)' }, { transform: 'translateX(-50%)' }],
      { duration: 7000 / speed, iterations: Infinity },
    )
    if (paused || hold || matchMedia('(prefers-reduced-motion: reduce)').matches) animation.pause()
    return () => animation.cancel()
  }, [speed, paused, hold])
  return (
    <div
      style={{
        height: '100%',
        display: 'grid',
        alignItems: 'center',
        containerType: 'size',
        overflow: 'hidden',
      }}
      tabIndex={0}
      onFocus={() => set(true)}
      onBlur={() => set(false)}
      aria-label="Loop forever"
    >
      <div
        aria-hidden
        ref={track}
        style={{
          width: 'max-content',
          display: 'flex',
          color,
          fontSize: '22cqw',
          fontWeight: 500,
          letterSpacing: '-.07em',
        }}
      >
        {[1, 2].map((i) => (
          <span key={i}>Loop ✳ Forever ✳&nbsp;</span>
        ))}
      </div>
    </div>
  )
}
