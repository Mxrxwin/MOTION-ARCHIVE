'use client'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { registry } from '@/effects/registry'
import { defaults, href, type Effect } from '@/effects/types'
import Demo from './Demo'
import { useState } from 'react'
import s from './Featured.module.css'
function Feature({ effect: e }: { effect: Effect }) {
  const [active, set] = useState(false)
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
        {(active || e.engine !== 'WebGL') && (
          <Demo
            effect={e}
            active={active}
            values={e.id === 'E08' ? { ...defaults(e), progress: active ? 1 : 0.54 } : undefined}
          />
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
    <section className={s.wrap + ' frame'}>
      <div className="mono">004 / Selection</div>
      <h2>Featured effects</h2>
      <div className={s.grid}>
        {[1, 4, 2, 18, 8, 15].map((n) => (
          <Feature key={n} effect={registry.find((e) => Number(e.id.slice(1)) === n)!} />
        ))}
      </div>
    </section>
  )
}
