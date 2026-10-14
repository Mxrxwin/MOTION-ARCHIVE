import { Favorite, Notes } from './Personal'
import Parameters from './Parameters'
import { useRef, useState } from 'react'
import { Pause, Play, RotateCcw, Maximize, Minimize } from 'lucide-react'
import type { Effect } from '@/effects/types'
import { Guide } from './Guide'
import { Implementation } from './CodeWindow'
import { defaults } from '@/effects/types'
import { ScrollLoop } from './ScrollLoop'
import Demo from './Demo'
import s from './Archive.module.css'
export default function Inspector({ effect: e }: { effect: Effect }) {
  const [paused, stop] = useState(
      () => typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches,
    ),
    [key, restart] = useState(0),
    [full, expand] = useState(false)
  const [tab, select] = useState(0)
  const tabs = ['Preview', 'Code', 'Guide', 'Notes']
  const [values, update] = useState(() => defaults(e))
  const [loop] = useState(() => (e.categories.includes('Scroll') ? new ScrollLoop() : undefined))
  function snapshot() {
    return loop && !paused ? { ...values, progress: Number(loop.current.toFixed(2)) } : values
  }
  function pause() {
    if (loop) update(snapshot())
    stop(true)
  }
  function setTab(index: number) {
    if (tab === 0 && loop) update(snapshot())
    select(index)
  }
  const trigger = useRef<HTMLButtonElement>(null)
  const modal = useRef<HTMLDialogElement>(null)
  const preview = (
    <>
      <div data-live className={s.live}>
        <Demo playback={loop} explicit values={values} key={key} effect={e} paused={paused} />
      </div>
      <div className={'row ' + s.controls}>
        <span className="mono">
          {e.engine} / {e.difficulty}
        </span>
        <button
          className="icon"
          aria-label={paused ? 'Play' : 'Pause'}
          onClick={() => {
            if (!paused) return pause()
            stop(false)
          }}
        >
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
        <button
          className="icon"
          aria-label="Restart"
          onClick={() => {
            loop?.seek(0)
            restart(key + 1)
            stop(false)
          }}
        >
          <RotateCcw size={16} />
        </button>
        <button
          className="icon"
          ref={full ? undefined : trigger}
          aria-label={full ? 'Collapse' : 'Expand'}
          onClick={() => {
            if (full) modal.current?.close()
            else {
              expand(true)
              modal.current?.showModal()
            }
          }}
        >
          {full ? <Minimize size={16} /> : <Maximize size={16} />}
        </button>
      </div>
    </>
  )
  return (
    <div className={s.inspector}>
      <div className="mono">
        {e.id} / {e.categories.join(' · ')}
      </div>
      <Favorite id={e.id} title={e.title} />
      <h2>{e.title}</h2>
      <p>{e.description}</p>
      <div className={s.deps}>
        {e.technologies.join(' / ')} · {e.dependencies.join(', ') || 'React only'}
      </div>

      <dialog
        ref={modal}
        aria-label={e.title}
        className={s.full}
        onClose={() => {
          expand(false)
          requestAnimationFrame(() => trigger.current?.focus())
        }}
      >
        {full && preview}
      </dialog>
      <div className={s.tabs} role="tablist" aria-label="Effect inspector">
        {tabs.map((t, i) => (
          <button
            key={t}
            id={'tab-' + t}
            role="tab"
            aria-controls="panel"
            aria-selected={tab === i}
            tabIndex={tab === i ? 0 : -1}
            onClick={() => setTab(i)}
            onKeyDown={(event) => {
              if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return
              event.preventDefault()
              const next =
                event.key === 'Home'
                  ? 0
                  : event.key === 'End'
                    ? tabs.length - 1
                    : (tab + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length
              setTab(next)
              document.getElementById('tab-' + tabs[next])?.focus()
            }}
          >
            {t}
          </button>
        ))}
      </div>
      <section role="tabpanel" id="panel" aria-labelledby={'tab-' + tabs[tab]}>
        {tab === 0 && !full && preview}
        {tab === 0 && (
          <Parameters
            effect={e}
            values={values}
            update={update}
            loop={paused ? undefined : loop}
            snapshot={snapshot}
            onSeek={(position) => {
              loop?.seek(position)
              update({ ...values, progress: position })
              stop(true)
            }}
            onReset={() => {
              const initial = defaults(e)
              if (loop) {
                loop.seek(paused ? Number(initial.progress) : 0)
                if (!paused) restart(key + 1)
              }
              update(initial)
            }}
          />
        )}
        {tab === 1 && <Implementation effect={e} values={values} />}
        {tab === 3 && <Notes id={e.id} />}
        {tab === 2 && <Guide effect={e} />}
      </section>
    </div>
  )
}
