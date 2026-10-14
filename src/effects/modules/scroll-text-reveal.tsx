'use client'
import type { Progress } from './progress'
import { gsap } from 'gsap'
import { ScrollFrame } from './ScrollFrame'
export default function ScrollText({
  progress,
  paused = false,
  stagger = 0.25,
  color = '#f2f2f0',
}: {
  progress?: Progress
  paused?: boolean
  stagger?: number
  color?: string
}) {
  return (
    <ScrollFrame
      progress={progress}
      paused={paused}
      animate={(el) =>
        gsap
          .timeline()
          .from(el.querySelectorAll('span'), { yPercent: 115, ease: 'power2.out', stagger, duration: 1 })
      }
    >
      <div
        style={{
          color,
          fontSize: 'min(14cqw,30cqh)',
          lineHeight: 1.03,
          letterSpacing: '-.065em',
          fontWeight: 530,
        }}
      >
        {['Reveal', 'by line.'].map((word) => (
          <div key={word} style={{ overflow: 'hidden' }}>
            <span style={{ display: 'block' }}>{word}</span>
          </div>
        ))}
      </div>
    </ScrollFrame>
  )
}
