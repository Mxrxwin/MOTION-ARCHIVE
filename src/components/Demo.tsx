'use client'
import { lazy, Suspense, useRef, type ComponentType } from 'react'
import { type Effect, type Values, defaults } from '@/effects/types'
import { registry } from '@/effects/registry'
import { useMotion } from './useMotion'
const modules = Object.fromEntries(
  registry.map(({ slug }) => [
    slug,
    lazy(() => import(`@/effects/modules/${slug}.tsx`) as Promise<{ default: ComponentType<Values> }>),
  ]),
)
export default function Demo({
  effect,
  values,
  paused = false,
  active = true,
}: {
  effect: Effect
  values?: Values
  paused?: boolean
  active?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const { visible, reduced } = useMotion(ref)
  const Module = modules[effect.slug]
  return (
    <div style={{ width: '100%', height: '100%', overflow: 'hidden' }} ref={ref}>
      {visible && (
        <Suspense fallback={null}>
          <Module {...(values ?? defaults(effect))} paused={paused || !active || reduced} />
        </Suspense>
      )}
    </div>
  )
}
