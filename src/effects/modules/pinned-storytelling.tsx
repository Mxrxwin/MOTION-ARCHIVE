'use client'
import type { Progress } from './progress'
import { gsap } from 'gsap'
import { ScrollFrame } from './ScrollFrame'
export default function PinnedStory({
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
        const items = el.querySelectorAll('span')
        const tl = gsap.timeline()
        items.forEach((item, i) => {
          tl.from(item, { autoAlpha: 0, yPercent: 70, duration: 0.42 }, i)
          if (i < 2) tl.to(item, { autoAlpha: 0, yPercent: -70, duration: 0.3 }, i + 0.7)
        })
        return tl
      }}
    >
      {['01 / Input', '02 / Map', '03 / Render'].map((line, i) => (
        <span
          key={line}
          style={{
            position: 'absolute',
            fontSize: '14cqw',
            letterSpacing: '-.06em',
            color: i === 1 ? color : '#eee',
          }}
        >
          {line}
        </span>
      ))}
    </ScrollFrame>
  )
}
