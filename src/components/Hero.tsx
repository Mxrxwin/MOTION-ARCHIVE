'use client'
import Link from 'next/link'
import { ArrowUpRight, ArrowDown } from 'lucide-react'
import KnotPoster from '@/effects/modules/KnotPoster'
import s from './Hero.module.css'
import { useRef, useState } from 'react'
import { useMotion } from './useMotion'
import dynamic from 'next/dynamic'
import { Pause, Play } from 'lucide-react'
const Morph = dynamic(() => import('@/effects/modules/wireframe-morph'), {
  ssr: false,
  loading: () => <KnotPoster />,
})
export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { visible, reduced } = useMotion(ref)
  const [paused, setPaused] = useState(false)
  return (
    <section ref={ref} className={s.hero + ' frame'}>
      <div className={s.copy}>
        <div className={'mono row ' + s.tag}>
          <b />
          Live system <span>/</span> 001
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
      <div className={s.art}>
        <Morph paused={paused || reduced || !visible} />
      </div>
      <div className={s.tools + ' row'}>
        {!reduced && (
          <button
            className="icon"
            aria-label={paused ? 'Play animation' : 'Pause animation'}
            onClick={() => setPaused(!paused)}
          >
            {paused ? <Play size={16} /> : <Pause size={16} />}
          </button>
        )}
      </div>
    </section>
  )
}
