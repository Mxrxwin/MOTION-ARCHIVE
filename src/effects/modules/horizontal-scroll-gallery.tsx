'use client'
import type { Progress } from './progress'
import { gsap } from 'gsap'
import { ScrollFrame } from './ScrollFrame'
export default function Gallery({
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
      animate={(el) => {
        const track = el.firstElementChild as HTMLElement
        return gsap
          .timeline()
          .to(track, { x: () => Math.min(0, el.clientWidth - track.scrollWidth), ease: 'none' })
      }}
    >
      <div
        style={{ display: 'flex', position: 'absolute', left: 0, gap: 10, padding: 10, height: '80%' }}
      >
        {[1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            style={{
              width: '44cqw',
              background:
                'repeating-radial-gradient(circle at ' +
                i * 20 +
                '% 20%,#101113 0 4px,' +
                color +
                ' 5px 6px)',
              fontSize: '12cqw',
              fontWeight: 600,
              padding: 10,
            }}
          >
            0{i}
          </div>
        ))}
      </div>
    </ScrollFrame>
  )
}
