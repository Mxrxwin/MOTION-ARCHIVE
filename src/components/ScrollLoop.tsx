import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP)

const travel = 1
const hold = 2
const period = travel + hold

// The timeline owns time, including the hold. Preserve its position across pause,
// fullscreen transitions and visibility changes without ticking while hidden.
export class ScrollLoop {
  private listeners = new Set<(value: number) => void>()
  elapsed = 0
  current = 0

  subscribe = (draw: (value: number) => void) => {
    this.listeners.add(draw)
    draw(this.current)
    return () => {
      this.listeners.delete(draw)
    }
  }

  seek(seconds: number) {
    this.elapsed = seconds
    const progress = Math.min(seconds / travel, 1)
    if (this.current === progress) return
    this.current = progress
    for (const draw of this.listeners) draw(this.current)
  }
}

export function Playback({ loop }: { loop: ScrollLoop }) {
  useGSAP(
    () => {
      const clock = { seconds: 0 }
      gsap
        .to(clock, {
          seconds: period,
          duration: period,
          ease: 'none',
          repeat: -1,
          onUpdate: () => loop.seek(clock.seconds),
        })
        .time(loop.elapsed)
    },
    { dependencies: [loop], revertOnUpdate: true },
  )
  return null
}
