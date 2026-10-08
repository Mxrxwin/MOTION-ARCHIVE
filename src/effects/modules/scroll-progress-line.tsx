'use client'
import { gsap } from 'gsap'
import { ScrollFrame } from './ScrollFrame'
export default function ProgressLine({
  progress,
  paused = false,
  color = '#c7ff43',
}: {
  progress?: number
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
          .from(el.querySelector('div div'), { scaleX: 0, transformOrigin: 'left', ease: 'none' })
      }
    >
      <div style={{ height: 6, width: '80%', background: '#333' }}>
        <div style={{ height: '100%', background: color }} />
      </div>
    </ScrollFrame>
  )
}
