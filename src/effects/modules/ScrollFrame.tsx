'use client'
import type { Progress } from './progress'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef, type ReactNode } from 'react'
gsap.registerPlugin(useGSAP, ScrollTrigger)
type Options = {
  progress?: Progress
  paused?: boolean
  children: ReactNode
  animate: (target: HTMLDivElement) => gsap.core.Timeline
}
export function ScrollFrame({ progress, paused, children, animate }: Options) {
  const host = useRef<HTMLDivElement>(null),
    stage = useRef<HTMLDivElement>(null)
  const driven = progress !== undefined
  const timeline = useRef<gsap.core.Timeline | null>(null)
  useGSAP(
    () => {
      const el = stage.current!
      const tl = animate(el).pause()
      timeline.current = tl
      if (!driven && !paused)
        ScrollTrigger.create({
          scroller: host.current,
          trigger: el,
          start: 'top top',
          pin: true,
          scrub: true,
          end: () => '+=' + el.clientHeight * 2,
          animation: tl,
          invalidateOnRefresh: true,
        })
      else if (!driven) tl.progress(1)
    },
    { scope: host, dependencies: [animate, driven, paused], revertOnUpdate: true },
  )
  useGSAP(
    () => {
      const tl = timeline.current!
      if (typeof progress === 'object') return progress.subscribe((value) => tl.progress(value))
      if (progress !== undefined) tl.progress(progress)
    },
    { dependencies: [animate, progress, paused], revertOnUpdate: true },
  )
  return (
    <div
      ref={host}
      tabIndex={driven ? undefined : 0}
      aria-label={driven ? undefined : 'Scroll through the animation'}
      style={{ width: '100%', height: '100%', overflow: driven || paused ? 'hidden' : 'auto' }}
    >
      <div
        ref={stage}
        style={{
          width: '100%',
          height: '100%',
          display: 'grid',
          placeItems: 'center',
          overflow: 'hidden',
          position: 'relative',
          containerType: 'size',
        }}
      >
        {children}
      </div>
    </div>
  )
}
