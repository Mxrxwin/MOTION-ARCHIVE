import { useRef, useState } from 'react'
import { Pause, Play, RotateCcw, Maximize, Minimize } from 'lucide-react'
import type { Effect } from '@/effects/types'
import Demo from './Demo'
import s from './Archive.module.css'
export default function Inspector({ effect: e }: { effect: Effect }) {
  const [paused, stop] = useState(false),
    [key, restart] = useState(0),
    [full, expand] = useState(false)
  const modal = useRef<HTMLDialogElement>(null)
  const preview = (
    <>
      <div data-live className={s.live}>
        <Demo key={key} effect={e} paused={paused} />
      </div>
      <div className={'row ' + s.controls}>
        <span className="mono">
          {e.engine} / {e.difficulty}
        </span>
        <button className="icon" aria-label={paused ? 'Play' : 'Pause'} onClick={() => stop(!paused)}>
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
        <button
          className="icon"
          aria-label="Restart"
          onClick={() => {
            restart(key + 1)
            stop(false)
          }}
        >
          <RotateCcw size={16} />
        </button>
        <button
          className="icon"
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
      <h2>{e.title}</h2>
      <p>{e.description}</p>
      {!full && preview}
      <dialog ref={modal} aria-label={e.title} className={s.full} onClose={() => expand(false)}>
        {full && preview}
      </dialog>
      <ol>
        {e.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </div>
  )
}
