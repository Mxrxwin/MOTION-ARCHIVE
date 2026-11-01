'use client'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { registry } from '@/effects/registry'
import { defaults, href, type Effect } from '@/effects/types'
import Demo from './Demo'
import { useState } from 'react'
import s from './Featured.module.css'
function Feature({ effect: e, live = false }: { effect: Effect; live?: boolean }) {
  const [active, set] = useState(false)
  const values = defaults(e)
  if (e.slug === 'iris-torus') values.intensity = 0.1
  if (e.id === 'E08') values.progress = active ? 1 : 0.54
  return (
    <Link
      className={s.feature}
      href={href(e.slug)}
      onPointerEnter={() => set(true)}
      onFocus={() => set(true)}
      onBlur={() => set(false)}
      onPointerLeave={() => set(false)}
    >
      <div
        className={s.preview}
        style={
          e.engine === 'WebGL'
            ? { background: 'var(--bg) center/cover url(/posters/' + e.slug + '.jpg)' }
            : undefined
        }
      >
        {(live || active || e.engine !== 'WebGL') && (
          <Demo effect={e} active={live || active} values={values} />
        )}
      </div>
      <div className={s.caption}>
        <div className="mono">
          {e.id} / {e.categories[0]} / {e.engine}
        </div>
        <h3>
          {e.title}
          <ArrowUpRight size={22} />
        </h3>
      </div>
    </Link>
  )
}
export default function Featured() {
  return (
    <section className={s.wrap + ' frame'} aria-labelledby="featured">
      <div className="mono">004 / Selection</div>
      <h2 id="featured">Featured effects</h2>
      <div className={s.grid + ' ' + s.pair}>
        {['lunar-relief', 'iris-torus'].map((slug) => (
          <Feature key={slug} effect={registry.find((e) => e.slug === slug)!} live />
        ))}
      </div>
      <div className={s.grid}>
        {[1, 4, 2, 18, 8, 15].map((n) => (
          <Feature key={n} effect={registry.find((e) => Number(e.id.slice(1)) === n)!} />
        ))}
      </div>
    </section>
  )
}
