'use client'
import { useSearchParams } from 'next/navigation'
import {
  useState,
  useRef,
  useEffect,
  useLayoutEffect,
  useSyncExternalStore,
  type ReactNode,
} from 'react'
import { LayoutGrid, List, Search, X, SlidersHorizontal, ArrowUpRight } from 'lucide-react'
import { registry } from '@/effects/registry'
import type { Effect } from '@/effects/types'
import { Favorite, References, useArchive } from './Personal'
import Demo from './Demo'
import Inspector from './Inspector'
import s from './Archive.module.css'
const categories = ['All effects', ...new Set(registry.flatMap((e) => e.categories))]
const technologies = [...new Set(registry.flatMap((e) => e.technologies))]
const difficulties = ['Beginner', 'Intermediate', 'Advanced']
const wide = '(min-width:1200px)'
function watch(fn: () => void) {
  const mq = matchMedia(wide)
  mq.addEventListener('change', fn)
  return () => mq.removeEventListener('change', fn)
}
function Drawer({ children, close }: { children: ReactNode; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return (
    <dialog
      ref={ref}
      className={s.drawer}
      aria-label="Effect details"
      onCancel={(event) => {
        // Keep the dialog visible until the URL update unmounts it and restores focus.
        event.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <div>
        <button className="action" onClick={close}>
          <X size={16} /> Close
        </button>
        {children}
      </div>
    </dialog>
  )
}
function Card({
  effect,
  selected,
  onSelect,
  active,
  activate,
  list,
}: {
  effect: Effect
  selected: boolean
  onSelect: () => void
  active: boolean
  activate: (id: string) => void
  list: boolean
}) {
  const scroll = effect.categories.includes('Scroll')
  return (
    <article
      onPointerEnter={() => activate(effect.id)}
      onFocus={() => activate(effect.id)}
      onBlur={() => activate('')}
      onPointerLeave={() => activate('')}
      className={s.card}
      data-selected={selected}
    >
      <div className={s.choose} onClick={onSelect}>
        {!list && (
          <div
            inert={effect.id === 'E28' || effect.id === 'E25'}
            className={s.thumbnail}
            aria-hidden
            style={
              effect.engine === 'WebGL'
                ? { backgroundImage: 'url(/posters/' + effect.slug + '.jpg)' }
                : undefined
            }
          >
            {(active || effect.engine !== 'WebGL') && (
              <Demo effect={effect} active={active || scroll} playback={scroll ? true : undefined} />
            )}
          </div>
        )}
        <button className={s.select} aria-pressed={selected}>
          <div className={s.info}>
            <span className="mono">
              {effect.id} / {effect.categories[0]}
            </span>
            <strong>{effect.title}</strong>
            <small>
              <span>{effect.engine}</span>
              {effect.difficulty}
            </small>
          </div>
          <ArrowUpRight size={17} />
        </button>
      </div>
      <Favorite id={effect.id} title={effect.title} />
    </article>
  )
}
export default function Archive() {
  const params = useSearchParams()
  const desktop = useSyncExternalStore(
    watch,
    () => matchMedia(wide).matches,
    () => false,
  )
  const [q, search] = useState(''),
    [category, filter] = useState('All effects'),
    [tech, technology] = useState(''),
    [difficulty, level] = useState('')
  const [list, layout] = useState(false),
    [open, toggle] = useState(false)
  const [active, activate] = useState('')
  const favorites = params.has('saved')
  const center = useRef<HTMLElement>(null)
  useEffect(() => {
    center.current?.scrollTo(0, 0)
  }, [q, tech, difficulty, category, favorites])
  const input = useRef<HTMLInputElement>(null)
  const selected = registry.find((e) => e.slug === params.get('effect'))
  useEffect(() => {
    function find(e: KeyboardEvent) {
      if (
        (e.ctrlKey || e.metaKey) &&
        e.key.toLowerCase() === 'k' &&
        !document.querySelector('dialog[open]')
      ) {
        e.preventDefault()
        input.current?.focus()
      }
    }
    document.addEventListener('keydown', find)
    return () => document.removeEventListener('keydown', find)
  }, [])
  function change(slug?: string) {
    const next = new URLSearchParams(params)
    if (slug) next.set('effect', slug)
    else next.delete('effect')
    history.pushState(null, '', '/components' + (next.size ? '?' + next : ''))
  }
  const { saved } = useArchive()

  function showSaved(value: boolean) {
    reset()
    toggle(false)
    history.pushState(null, '', value ? '/components?saved=1' : '/components')
  }
  const pool = favorites ? registry.filter((e) => saved.includes(e.id)) : registry
  const results = pool.filter(
    (e) =>
      (category === categories[0] || e.categories.includes(category)) &&
      (!tech || e.technologies.includes(tech)) &&
      (!difficulty || e.difficulty === difficulty) &&
      [e.title, e.slug, e.id, e.description, ...e.categories, ...e.technologies]
        .join(' ')
        .toLowerCase()
        .includes(q.toLowerCase().trim()),
  )
  const current = selected ?? results[0] ?? registry[0]
  const detail = <Inspector key={current.id} effect={current} />
  function reset() {
    search('')
    filter(categories[0])
    technology('')
    level('')
  }
  return (
    <main
      className={s.shell}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && !document.querySelector('dialog[open]')) toggle(false)
      }}
    >
      <aside aria-label="Filters" className={s.sidebar} data-open={open}>
        <h2 className="mono">Categories</h2>
        {categories.map((c, i) => (
          <button
            key={c}
            aria-pressed={category === c && (!favorites || !!i)}
            onClick={() => {
              if (!i && favorites) showSaved(false)
              filter(c)
              toggle(false)
            }}
          >
            {c}
            <span>{pool.filter((e) => !i || e.categories.includes(c)).length}</span>
          </button>
        ))}
        <h2 className="mono">Personal</h2>
        <button aria-pressed={favorites} onClick={() => showSaved(!favorites)}>
          Saved<span>{saved.length}</span>
        </button>
        <References />
        <h2 className="mono">Technology</h2>
        <select value={tech} aria-label="Technology" onChange={(e) => technology(e.target.value)}>
          <option value="">All technologies</option>
          {technologies.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        <h2 className="mono">Difficulty</h2>
        <select value={difficulty} aria-label="Difficulty" onChange={(e) => level(e.target.value)}>
          <option value="">All levels</option>
          {difficulties.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        <button className={s.compact} onClick={() => toggle(false)}>
          Show results ({results.length})
        </button>
        <button className={s.reset} onClick={reset}>
          Reset filters
        </button>
      </aside>
      <section ref={center} className={s.center} aria-label="Effect catalog">
        <div className={s.toolbar}>
          <div className="row">
            <h1>{favorites ? 'Saved' : category}</h1>
            <span className="mono" aria-live="polite">
              {results.length}
            </span>
            <button
              className={'icon ' + s.compact}
              aria-label="Filters"
              aria-expanded={open}
              onClick={() => toggle(!open)}
            >
              <SlidersHorizontal size={16} />
            </button>
            {[false, true].map((v, i) => (
              <button
                key={i}
                className="icon"
                aria-label={v ? 'List' : 'Grid'}
                aria-pressed={list === v}
                onClick={() => layout(v)}
              >
                {v ? <List size={17} /> : <LayoutGrid size={17} />}
              </button>
            ))}
          </div>
          <label className={'row ' + s.search}>
            <Search size={17} />
            <input
              type="search"
              ref={input}
              placeholder="Search effects…"
              aria-label="Search effects"
              value={q}
              onChange={(e) => search(e.target.value)}
            />
            <kbd>⌘ K</kbd>
          </label>
          {(tech || difficulty || category !== categories[0]) && (
            <div className={'row ' + s.chips}>
              {category !== categories[0] && (
                <button onClick={() => filter(categories[0])}>{category} ×</button>
              )}
              {tech && <button onClick={() => technology('')}>{tech} ×</button>}
              {difficulty && <button onClick={() => level('')}>{difficulty} ×</button>}
            </div>
          )}
        </div>
        <div className={s.results} data-list={list}>
          {results.map((e) => (
            <Card
              list={list}
              active={active === e.id}
              activate={activate}
              key={e.id}
              effect={e}
              selected={current === e && (desktop || !!selected)}
              onSelect={() => change(e.slug)}
            />
          ))}
        </div>
        {!results.length && (
          <div className={s.empty}>
            <p>
              {favorites && !pool.length
                ? 'Bookmark an effect to save it here.'
                : 'No effects match this search.'}
            </p>
            {favorites && (
              <button className="action" onClick={() => showSaved(false)}>
                Browse all effects
              </button>
            )}
            <button className="action" onClick={reset}>
              Reset filters
            </button>
          </div>
        )}
      </section>
      {desktop ? (
        <aside className={s.detail} key={current.id}>
          {detail}
        </aside>
      ) : (
        selected && <Drawer close={() => change()}>{detail}</Drawer>
      )}
    </main>
  )
}
