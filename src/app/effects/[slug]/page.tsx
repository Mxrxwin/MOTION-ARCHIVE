import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowUpRight, ArrowLeft } from 'lucide-react'
import { registry } from '@/effects/registry'
import { href } from '@/effects/types'
import { origin, pageMeta, reference, repo, source } from '@/site'
import StructuredData from '@/components/StructuredData'
import Preview from './Preview'
import s from '../effects.module.css'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export function generateStaticParams() {
  return registry.map(({ slug }) => ({ slug }))
}
async function lookup({ params }: Props) {
  const { slug } = await params
  return registry.find((e) => e.slug === slug) ?? notFound()
}

export async function generateMetadata(props: Props) {
  const e = await lookup(props)
  const tech = e.engine === 'WebGL' ? 'Three.js' : e.technologies.includes('GSAP') ? 'GSAP' : e.engine
  return pageMeta(
    reference(e.slug),
    e.title + ' — React & ' + tech + ' Example | Motion Archive',
    e.description + ' Try the live demo and explore the React and TypeScript source.',
    e.engine === 'WebGL' ? '/posters/' + e.slug + '.jpg' : undefined,
  )
}

export default async function Study(props: Props) {
  const e = await lookup(props)
  const related = registry
    .filter((r) => r.slug !== e.slug && r.categories.some((c) => e.categories.includes(c)))
    .sort(
      (a, b) =>
        Number(b.categories[0] === e.categories[0]) - Number(a.categories[0] === e.categories[0]),
    )
    .slice(0, 3)
  return (
    <main className={'frame ' + s.page}>
      <StructuredData
        data={{
          '@type': 'SoftwareSourceCode',
          name: e.title,
          description: e.description,
          url: origin + reference(e.slug),
          programmingLanguage: 'TypeScript',
          runtimePlatform: 'React',
          codeRepository: repo,
          codeSampleType: 'full',
          keywords: e.technologies.concat(e.categories),
          isPartOf: { '@type': 'CollectionPage', url: origin + '/effects', name: 'Effect guides' },
          sameAs: source(e.slug),
        }}
      />
      <Link className={'row ' + s.back} href="/effects">
        <ArrowLeft size={17} /> All effect guides
      </Link>
      <div className={s.study}>
        <section>
          <div className="mono">
            {e.id} / {e.technologies.join(' · ')}
          </div>
          <h1>{e.title}</h1>
          <p className={s.intro}>{e.description}</p>
          <div className={s.actions}>
            <Link className="action primary" href={href(e.slug)}>
              Customize effect <ArrowUpRight size={18} />
            </Link>
            <a className="row" href={source(e.slug)}>
              Source on GitHub <ArrowUpRight size={17} />
            </a>
          </div>
        </section>
        <Preview effect={e} />
      </div>
      <section className={s.group}>
        <h2>How it works</h2>
        <div>
          <ol>
            {e.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <p>{e.advice}</p>
        </div>
      </section>
      <section className={s.group}>
        <h2>React parameters</h2>
        <dl>
          {e.params.map((p) => (
            <div key={p.key}>
              <dt>
                <code>{p.key}</code> <span className="mono">{String(p.initial)}</span>
              </dt>
              <dd>{p.help}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className={s.group}>
        <h2>Related effects</h2>
        <div>
          {related.map((r) => (
            <Link className={s.item} key={r.id} href={reference(r.slug)}>
              <span className="mono">{r.id}</span>
              <h3>{r.title}</h3>
              <ArrowUpRight size={20} />
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}
