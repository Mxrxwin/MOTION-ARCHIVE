'use client'
import type { Progress } from './progress'
import { gsap } from 'gsap'
import { ScrollFrame } from './ScrollFrame'
export default function Layers({
  progress,
  paused = false,
  intensity = 1,
}: {
  progress?: Progress
  paused?: boolean
  intensity?: number
}) {
  return (
    <ScrollFrame
      progress={progress}
      paused={paused}
      animate={(el) =>
        gsap
          .timeline()
          .fromTo(
            el.querySelectorAll('svg'),
            { yPercent: (i) => i * 11 * intensity },
            { yPercent: (i) => -i * 11 * intensity, ease: 'none' },
          )
      }
    >
      {[0, 1, 2, 3].map((i) => (
        <svg
          key={i}
          style={{ position: 'absolute', width: '100%', height: '100%' }}
          viewBox="0 0 400 240"
          preserveAspectRatio="none"
        >
          {i === 0 && <circle cx="250" cy="79" r="50" fill="#c7ff43" />}
          <path
            d={'M0 ' + (80 + i * 36) + ' q70 -85 160 -25 T400 ' + (36 + i * 41) + 'V400 H0Z'}
            fill={['#87898c', '#515357', '#292b2e', '#0a0b0c'][i]}
          />
        </svg>
      ))}
    </ScrollFrame>
  )
}
