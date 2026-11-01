'use client'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { gsap, useGSAP } from './scroll'
import { href } from '@/effects/types'
import { paintLab } from './paintLab'
import s from './Story.module.css'

const stages = [
  ['Cursor Dot Grid', 'cursor-dot-grid'],
  ['Interactive Cube Lattice', 'interactive-cube-lattice'],
  ['Particle Field', 'particle-field'],
  ['Dither Field', 'dither-field'],
]
function Lab({ frame }: { frame?: number }) {
  const root = useRef<HTMLDivElement>(null),
    canvas = useRef<HTMLCanvasElement>(null)
  const [index, select] = useState(frame ?? 0)
  useGSAP(
    () => {
      const c = canvas.current!,
        box = root.current!,
        ctx = c.getContext('2d')!
      const state = { value: frame === undefined ? 0 : frame * 0.25 + 0.12 }
      let lastIndex = frame ?? 0
      let x = -1,
        y = -1
      function draw() {
        const p = state.value
        paintLab(ctx, p, x, y)
        box.style.setProperty('--progress', String(p))
        const next = Math.min(3, Math.floor(p * 4))
        if (frame === undefined && next !== lastIndex) {
          lastIndex = next
          select(next)
        }
      }
      function resize() {
        const ratio = Math.min(1.5, devicePixelRatio)
        c.width = c.clientWidth * ratio
        c.height = c.clientHeight * ratio
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
        draw()
      }
      const observer = new ResizeObserver(resize)
      observer.observe(c)
      function point(e: PointerEvent) {
        x = e.offsetX
        y = e.offsetY
        draw()
      }
      function leave() {
        x = y = -1
        draw()
      }
      const motion = gsap.matchMedia()
      if (frame !== undefined) {
        motion.add('(prefers-reduced-motion: no-preference)', () => {
          state.value = frame * 0.25 + 0.02
          gsap.to(state, {
            value: frame * 0.25 + 0.218,
            ease: 'none',
            onUpdate: draw,
            scrollTrigger: { trigger: box, start: 'top bottom', end: 'bottom top', scrub: true },
          })
          c.addEventListener('pointermove', point)
          c.addEventListener('pointerleave', leave)
          return () => {
            state.value = frame * 0.25 + 0.12
            leave()
            c.removeEventListener('pointermove', point)
            c.removeEventListener('pointerleave', leave)
          }
        })
      } else {
        gsap.to(state, {
          value: 1,
          ease: 'none',
          onUpdate: draw,
          scrollTrigger: {
            trigger: box,
            start: () => 'top ' + getComputedStyle(document.documentElement).getPropertyValue('--bar'),
            end: () => '+=' + innerHeight * 2.55,
            pin: true,
            scrub: 0.22,
            invalidateOnRefresh: true,
          },
        })
        c.addEventListener('pointermove', point)
        c.addEventListener('pointerleave', leave)
      }
      return () => {
        motion.revert()
        observer.disconnect()
        c.removeEventListener('pointermove', point)
        c.removeEventListener('pointerleave', leave)
      }
    },
    { scope: root },
  )
  return (
    <div className={s.lab + ' frame'} ref={root}>
      <div className={'mono row ' + s.top}>
        <span>003 / Scroll lab</span>
        <span>0{index + 1} — 04</span>
      </div>
      <canvas ref={canvas} aria-hidden />
      <Link href={href(stages[index][1])}>
        {stages[index][0]} <ArrowUpRight />
      </Link>
      <div className={s.bar} />
    </div>
  )
}
export default function Story() {
  const root = useRef<HTMLDivElement>(null)
  const [desktop, setDesktop] = useState(false)
  useEffect(() => {
    // The desktop pin inserts scroll space after the browser resolves the initial anchor.
    if (!desktop || location.hash !== '#featured') return
    const frame = requestAnimationFrame(() => document.getElementById('featured')?.scrollIntoView())
    return () => cancelAnimationFrame(frame)
  }, [desktop])
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('h2 span', {
          yPercent: 105,
          stagger: 0.28,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top 92%', end: 'top 34%', scrub: true },
        })
      })
      mm.add('(min-width: 761px) and (prefers-reduced-motion: no-preference)', () => {
        setDesktop(true)
        return () => setDesktop(false)
      })
      return () => mm.revert()
    },
    { scope: root },
  )
  return (
    <div ref={root}>
      <section className={'frame ' + s.statement} id="manifesto">
        <Link className="mono row" href={href('scroll-text-reveal')}>
          002 / Manifesto <ArrowUpRight size={16} />
        </Link>
        <h2>
          <span>Interaction is </span>
          <span>a material.</span>
        </h2>
        <div className="mono">DOM　/　CSS　/　CANVAS　/　WEBGL　/　GLSL</div>
      </section>
      {desktop ? <Lab key="desktop" /> : stages.map((stage, i) => <Lab frame={i} key={stage[1]} />)}
    </div>
  )
}
