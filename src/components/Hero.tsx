'use client'
import Link from 'next/link'
import { ArrowUpRight, ArrowDown } from 'lucide-react'
import KnotPoster from '@/effects/modules/KnotPoster'
import s from './Hero.module.css'
export default function Hero() {
  return (
    <section className={s.hero + ' frame'}>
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
          A living archive of interactive graphics,
          <br />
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
        <KnotPoster />
      </div>
    </section>
  )
}
