'use client'
import { memo, lazy, Suspense, useRef, useState, type ComponentType } from 'react'
import { type Effect, type Values, defaults } from '@/effects/types'
import { registry } from '@/effects/registry'
import { ScrollLoop, Playback } from './ScrollLoop'
import { useMotion } from './useMotion'
const modules = Object.fromEntries(
  registry.map(({ slug }) => [
    slug,
    lazy(
      () =>
        import(`@/effects/modules/${slug}.tsx`) as Promise<{
          default: ComponentType<Record<string, Values[string] | ScrollLoop>>
        }>,
    ),
  ]),
)
function Demo({
  effect,
  values,
  paused = false,
  active = true,
  explicit = false,
  playback,
}: {
  effect: Effect
  values?: Values
  paused?: boolean
  active?: boolean
  explicit?: boolean
  playback?: ScrollLoop | true
}) {
  const ref = useRef<HTMLDivElement>(null)
  const { visible, reduced } = useMotion(ref)
  const [cardLoop] = useState(() => (playback === true ? new ScrollLoop() : undefined))
  const loop = playback === true ? cardLoop : playback
  const stopped = paused || !active || (reduced && !explicit)
  const Module = modules[effect.slug]
  return (
    <div style={{ width: '100%', height: '100%', overflow: 'hidden' }} ref={ref}>
      {visible && (
        <Suspense fallback={null}>
          {loop && !stopped && <Playback loop={loop} />}
          <Module
            {...(values ?? defaults(effect))}
            {...(effect.engine === 'WebGL' ? { poster: '/posters/' + effect.slug + '.jpg' } : {})}
            {...(loop && !stopped ? { progress: loop } : {})}
            paused={stopped}
          />
        </Suspense>
      )}
    </div>
  )
}

export default memo(Demo)
