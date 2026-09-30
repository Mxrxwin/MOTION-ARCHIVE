import type { Effect } from '@/effects/types'
import Demo from './Demo'
import s from './Archive.module.css'
export default function Inspector({ effect: e }: { effect: Effect }) {
  return (
    <div className={s.inspector}>
      <div className="mono">
        {e.id} / {e.categories.join(' · ')}
      </div>
      <h2>{e.title}</h2>
      <p>{e.description}</p>
      <div className={s.live}>
        <Demo effect={e} />
      </div>
      <div className="mono">
        {e.engine} / {e.difficulty}
      </div>
      <ol>
        {e.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </div>
  )
}
