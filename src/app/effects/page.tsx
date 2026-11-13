import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import StructuredData from '@/components/StructuredData'
import { registry } from '@/effects/registry'
import { pageMeta, origin, reference } from '@/site'
import s from './effects.module.css'

const intro =
  'Browse ' +
  registry.length +
  ' motion design references for interactive websites. Each guide includes a live demo, implementation steps and React source code.'
export const metadata = pageMeta(
  '/effects',
  'Web Animation & Creative Coding Guides — Motion Archive',
  intro,
)
const categories: Record<string, string> = {
  Hover: 'Hover effects and micro-interactions',
  Cursor: 'Cursor and pointer effects',
  Scroll: 'Scroll-driven animations',
  '3D': 'Interactive 3D and particle systems',
  Shaders: 'WebGL shaders',
  Typography: 'Kinetic typography',
  Transitions: 'Page and UI transitions',
  ASCII: 'ASCII art',
}
const groups = Object.entries(
  Object.groupBy(registry, (e) => (e.categories.includes('ASCII') ? 'ASCII' : e.categories[0])),
).map(([key, effects]) => ({ key, label: categories[key] ?? key, effects: effects ?? [] }))
export default function Directory() {
  const entries = groups.flatMap((group) => group.effects)
  return (
    <main className={'frame ' + s.page}>
      <StructuredData
        data={{
          '@type': 'CollectionPage',
          url: origin + '/effects',
          name: 'Effect guides',
          description: intro,
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: entries.length,
            itemListElement: entries.map((e, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: e.title,
              url: origin + reference(e.slug),
            })),
          },
        }}
      />
      <div className="mono">Motion Archive / {entries.length} studies</div>
      <h1>Effect guides</h1>
      <p className={s.intro}>{intro}</p>
      <nav aria-label="Jump to a technique" className={s.jump}>
        {groups.map((g) => (
          <a key={g.key} href={'#' + g.key}>
            {g.key}
          </a>
        ))}
      </nav>
      {groups.map((g) => (
        <section key={g.key} id={g.key} className={s.group}>
          <h2>{g.label}</h2>
          <div>
            {g.effects.map((e) => (
              <Link key={e.slug} href={reference(e.slug)} prefetch={false} className={s.item}>
                <span className="mono">{e.id}</span>
                <div>
                  <h3>{e.title}</h3>
                  <p>{e.description}</p>
                </div>
                <ArrowUpRight size={22} />
              </Link>
            ))}
          </div>
        </section>
      ))}
    </main>
  )
}
