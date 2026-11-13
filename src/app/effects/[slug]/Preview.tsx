'use client'
import { useMotion } from '@/components/useMotion'
import { useRef, useState } from 'react'
import type { Effect } from '@/effects/types'
import Demo from '@/components/Demo'
import { Pause, Play } from 'lucide-react'
import s from '../effects.module.css'

export default function Preview({ effect }: { effect: Effect }) {
  const ref = useRef<HTMLDivElement>(null)
  const { reduced } = useMotion(ref)
  const [override, setPaused] = useState<boolean | null>(null)
  const paused = override ?? reduced
  return (
    <div ref={ref} className={s.preview}>
      <Demo
        effect={effect}
        explicit
        paused={paused}
        playback={effect.categories.includes('Scroll') ? true : undefined}
      />
      <button
        className="icon"
        aria-label={paused ? 'Play effect' : 'Pause effect'}
        onClick={() => setPaused(!paused)}
      >
        {paused ? <Play size={16} /> : <Pause size={16} />}
      </button>
    </div>
  )
}
