import type { Effect, Values } from '@/effects/types'
import { defaults } from '@/effects/types'
import { CopyButton } from './CodeWindow'
import s from './Archive.module.css'
export default function Parameters({
  effect,
  values,
  update,
}: {
  effect: Effect
  values: Values
  update: (v: Values) => void
}) {
  return (
    <div className={s.params}>
      <div className="row">
        <span className="mono">Parameters</span>
        <CopyButton text={JSON.stringify(values, null, 2)} label="Copy config" />
        <button onClick={() => update(defaults(effect))}>Reset</button>
      </div>
      {effect.params.map((p) => (
        <label key={p.key} title={p.help}>
          {p.label}
          {p.kind === 'boolean' ? (
            <input
              type="checkbox"
              checked={Boolean(values[p.key])}
              onChange={(e) => update({ ...values, [p.key]: e.target.checked })}
            />
          ) : (
            <input
              type={p.kind}
              {...(p.kind === 'range' ? { min: p.min, max: p.max, step: p.step } : {})}
              value={String(values[p.key])}
              onChange={(e) =>
                update({
                  ...values,
                  [p.key]: p.kind === 'range' ? e.target.valueAsNumber : e.target.value,
                })
              }
            />
          )}
          <output>{String(values[p.key])}</output>
        </label>
      ))}
      <p>{effect.advice}</p>
    </div>
  )
}
