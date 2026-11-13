'use client'
import Link from 'next/link'
import { useState } from 'react'
import { ArrowUpRight, GitPullRequest } from 'lucide-react'
import { Mark, Nav } from './Header'
import { repo } from '@/site'
import { registry } from '@/effects/registry'
import { defaults, href } from '@/effects/types'
import { CodeWindow } from './CodeWindow'
import Demo from './Demo'
import s from './Closing.module.css'
export default function Closing() {
  const effect = registry[0]
  const [strength, change] = useState(0.36)
  return (
    <>
      <section className={s.teaser + ' frame'}>
        <div className="mono">005 / Implementation</div>
        <h2>{effect.title}</h2>
        <div className={s.split}>
          <div className={s.stage}>
            <Demo effect={effect} values={{ ...defaults(effect), strength }} />
            <label className="row">
              Strength{' '}
              <input
                aria-label="Strength"
                type="range"
                min=".05"
                max=".8"
                step=".01"
                value={strength}
                onChange={(e) => change(e.target.valueAsNumber)}
              />
              <output>{strength.toFixed(2)}</output>
            </label>
          </div>
          <CodeWindow slug={effect.slug} short />
        </div>
        <Link className="row" href={href(effect.slug)}>
          Open inspector <ArrowUpRight size={18} />
        </Link>
      </section>
      <section className={'frame ' + s.close}>
        <div className="mono">006 / Archive</div>
        <h2>See it. Understand it. Build it.</h2>
        <p>
          Explore {registry.length} interactive design references, from scroll-driven typography to
          Three.js particle backgrounds. Each includes a live React demo and TypeScript source.
        </p>
        <Link className="action primary" href="/components">
          Explore the archive <ArrowUpRight size={20} />
        </Link>
      </section>
      <section className={'frame ' + s.contribute}>
        <div>
          <h2>Contributions welcome</h2>
          <p>Suggest an effect, improve a demo or share a fix.</p>
        </div>
        <a className="action" href={repo + '#contributing'} target="_blank" rel="noreferrer">
          <GitPullRequest size={17} /> Contribute on GitHub <ArrowUpRight size={16} />
        </a>
      </section>
      <footer className={'frame ' + s.footer}>
        <Mark />
        <Nav />
        <Link href="/effects">Effect guides</Link>
        <a href={repo} target="_blank" rel="noreferrer">
          Source on GitHub ↗
        </a>
        <a href={repo + '#credits'}>Credits</a>
      </footer>
    </>
  )
}
