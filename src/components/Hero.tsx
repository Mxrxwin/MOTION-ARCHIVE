'use client'
import { gsap, useGSAP } from './scroll'
import Link from 'next/link'
import { ArrowUpRight, ArrowDown, ChevronLeft, ChevronRight } from 'lucide-react'
import { href } from '@/effects/types'
import { registry } from '@/effects/registry'
import KnotPoster from '@/effects/modules/KnotPoster'
import s from './Hero.module.css'
import { useRef, useState } from 'react'
import { useMotion } from './useMotion'
import dynamic from 'next/dynamic'
import { Pause, Play, Scan, Plus } from 'lucide-react'
const Morph = dynamic(() => import('@/effects/modules/wireframe-morph'), {
  ssr: false,
  loading: () => <KnotPoster />,
})
const Tide = dynamic(() => import('@/effects/modules/particle-tide'), { ssr: false })
const Iris = dynamic(() => import('@/effects/modules/iris-torus'), { ssr: false })
const Moon = dynamic(() => import('@/effects/modules/lunar-relief'), {
  ssr: false,
  loading: () => <div className={s.moonPoster} aria-hidden />,
})
const scenes = ['lunar-relief', 'iris-torus', 'particle-tide', 'wireframe-morph'].map((slug) =>
  registry.find((e) => e.slug === slug)!,
)
export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { visible, reduced } = useMotion(ref)
  const [paused, setPaused] = useState(false)
  const [index, switchScene] = useState(0)
  const scene = scenes[index]
  const step = (delta: number) => switchScene((i) => (i + delta + scenes.length) % scenes.length)
  const scroll = useRef(0)
  const motion = { scroll, paused: paused || reduced || !visible }
  const poster = '/posters/' + scene.slug + '.jpg'
  const tag = useRef<HTMLSpanElement>(null)
  useGSAP(
    () => {
      if (reduced || paused) return
      gsap
        .timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: ref.current, start: 'top top', end: '36% top', scrub: 0.18 },
        })
        .to(
          scroll,
          {
            current: 1,
            onUpdate: () => {
              if (tag.current)
                tag.current.textContent =
                  scroll.current > 0.5
                    ? scene.slug === 'wireframe-morph'
                      ? 'Diagram'
                      : 'Scroll'
                    : 'Live system'
            },
          },
          0,
        )
        .to('[data-art]', { yPercent: 9 }, 0)
        .to('h1', { scale: 0.89, transformOrigin: 'left center', opacity: 0.45 }, 0)
      return () => {
        if (tag.current) tag.current.textContent = 'Live system'
      }
    },
    { scope: ref, dependencies: [reduced, paused, scene.slug], revertOnUpdate: true },
  )
  const coords = useRef<HTMLSpanElement>(null)
  return (
    <section
      ref={ref}
      onPointerMove={(event) => {
        const el = event.currentTarget,
          bounds = el.getBoundingClientRect()
        const x = event.clientX - bounds.left,
          y = event.clientY - bounds.top
        if (!reduced && !paused) {
          el.style.setProperty('--x', x + 'px')
          el.style.setProperty('--y', y + 'px')
        }
        const fmt = (v: number) => Math.round(v).toString().padStart(4, '0')
        coords.current!.textContent = 'X ' + fmt(x) + '   Y ' + fmt(y)
      }}
      className={s.hero + ' frame'}
    >
      <div className={s.copy}>
        <div className={'mono row ' + s.tag}>
          <b />
          <em style={{ fontStyle: 'normal' }} ref={tag}>
            Live system
          </em>{' '}
          <span>/</span> 001
        </div>
        <h1>
          THE WEB,
          <br />
          IN MOTION<span>.</span>
        </h1>
        <p>
          A living archive of interactive graphics, <br />
          web animation and creative frontend techniques.
        </p>
        <div className={'row ' + s.links}>
          <Link className="action primary" href="/components">
            Explore components <ArrowUpRight size={21} />
          </Link>
          <a className="row" href="#manifesto">
            Scroll to explore <ArrowDown size={18} />
          </a>
        </div>
      </div>
      <div data-art={scene.slug} className={s.art}>
        <div key={scene.slug} className={s.stage}>
          {scene.slug === 'wireframe-morph' && <Morph {...motion} />}
          {scene.slug === 'lunar-relief' && <Moon {...motion} poster={poster} />}
          {scene.slug === 'particle-tide' && <Tide {...motion} poster={poster} />}
          {scene.slug === 'iris-torus' && <Iris {...motion} poster={poster} intensity={0.1} />}
        </div>
      </div>
      <div className={s.marks} aria-hidden>
        {[0, 1, 2, 3].map((i) => (
          <Plus key={i} size={16} />
        ))}
      </div>
      <div className={s.coords + ' mono row'}>
        <Scan size={17} />
        <span ref={coords}>X 0000{'   '}Y 0000</span>
      </div>
      <div className={s.tools + ' row'}>
        <Link href={href(scene.slug)} className="mono row" aria-live="polite" aria-atomic="true">
          <span>{scene.id}</span> {scene.title} <ArrowUpRight size={15} />
        </Link>
        <div className={s.transport + ' row'}>
          <button className="icon" aria-label="Previous scene" onClick={() => step(-1)}>
            <ChevronLeft size={17} />
          </button>
          {!reduced && (
            <button
              className="icon"
              aria-label={paused ? 'Play animation' : 'Pause animation'}
              onClick={() => setPaused(!paused)}
            >
              {paused ? <Play size={16} /> : <Pause size={16} />}
            </button>
          )}
          <button className="icon" aria-label="Next scene" onClick={() => step(1)}>
            <ChevronRight size={17} />
          </button>
        </div>
      </div>
    </section>
  )
}
