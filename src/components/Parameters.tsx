import type { Effect, Values } from '@/effects/types'
import { useLayoutEffect, useRef } from 'react'
import type { ScrollLoop } from './ScrollLoop'

import { CopyButton } from './CodeWindow'
import s from './Archive.module.css'

function ProgressSlider({
  loop,
  value,
  seek,
}: {
  loop?: ScrollLoop
  value: number
  seek: (position: number) => void
}) {
  const input = useRef<HTMLInputElement>(null)
  const output = useRef<HTMLOutputElement>(null)
  useLayoutEffect(() => {
    function draw(position: number) {
      const text = position.toFixed(2)
      input.current!.value = text
      output.current!.value = text
    }
    if (loop) return loop.subscribe(draw)
    draw(value)
  }, [loop, value])
  return (
    <>
      <input
        ref={input}
        aria-label="Scroll progress"
        type="range"
        min={0}
        max={1}
        step={0.01}
        onPointerDown={(event) => {
          if (loop) seek(event.currentTarget.valueAsNumber)
        }}
        onChange={(event) => seek(event.currentTarget.valueAsNumber)}
      />
      <output ref={output} aria-live="off" />
    </>
  )
}

export default function Parameters({
  effect,
  values,
  update,
  loop,
  snapshot,
  onSeek,
  onReset,
}: {
  effect: Effect
  values: Values
  update: (v: Values) => void
  loop?: ScrollLoop
  snapshot: () => Values
  onSeek: (position: number) => void
  onReset: () => void
}) {
  return (
    <div className={s.params}>
      <div className="row">
        <span className="mono">Parameters</span>
        <CopyButton text={() => JSON.stringify(snapshot(), null, 2)} label="Copy config" />
        <button onClick={onReset}>Reset</button>
      </div>
      {effect.params.map((p) => (
        <label key={p.key} title={p.help}>
          {p.label}
          {p.key === 'progress' ? (
            <ProgressSlider loop={loop} value={Number(values.progress)} seek={onSeek} />
          ) : (
            <>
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
            </>
          )}
        </label>
      ))}
      <p>{effect.advice}</p>
    </div>
  )
}
