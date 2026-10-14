'use client'
import type { Progress } from './progress'
import { gsap } from 'gsap'
import { ScrollFrame } from './ScrollFrame'
export default function ProgressLine({
  progress,
  paused = false,
  color = '#c7ff43',
}: {
  progress?: Progress
  paused?: boolean
  color?: string
}) {
  return (
    <ScrollFrame
      progress={progress}
      paused={paused}
      animate={(el) =>
        gsap
          .timeline()
          .from(el.querySelector('[data-fill]'), { scaleX: 0, transformOrigin: 'left', ease: 'none' })
      }
    >
      <div style={{ height: 6, width: '80%', background: '#333' }}>
        <div data-fill style={{ height: '100%', background: color }} />
      </div>
    </ScrollFrame>
  )
}
