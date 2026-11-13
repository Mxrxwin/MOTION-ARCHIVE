import type { Effect } from '@/effects/types'
import s from './Archive.module.css'
import Link from 'next/link'
import { reference } from '@/site'
export function Guide({ effect: e }: { effect: Effect }) {
  const gpu = e.engine === 'WebGL',
    gsap = e.technologies.includes('GSAP')
  return (
    <div className={s.guide}>
      <h3>How it works</h3>
      <p>{e.description}</p>
      <Link href={reference(e.slug)}>View the {e.title} reference ↗</Link>
      <ol>
        {e.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <h3>Integration</h3>
      <ol>
        <li>
          Create a client component in a React TypeScript project.{' '}
          {e.dependencies.length
            ? 'Run the install command on the Code tab.'
            : 'No additional packages are needed.'}
        </li>
        <li>Save every source file in the same folder, keeping the filenames shown.</li>
        <li>
          Copy Usage into a sibling component. Size its parent and test at touch and desktop widths.
        </li>
      </ol>
      {e.categories.includes('Scroll') && !gpu && (
        <p>
          Omit progress to enable native scrolling within the example. Set progress from 0 to 1 to
          control it externally.
        </p>
      )}
      <h3>Parameters</h3>
      {e.params.map((p) => (
        <p key={p.key}>
          <b>
            {p.label} ({String(p.initial)})
          </b>{' '}
          {p.help}
        </p>
      ))}
      <h3>Usage and limits</h3>
      <p>{e.advice}</p>
      <p>
        Pass paused when offscreen or when the user prefers reduced motion. Keep essential actions
        keyboard accessible and provide text for meaningful graphics.
      </p>
      <h3>Further reading</h3>
      {gpu && (
        <>
          <a href="https://threejs.org/docs/" target="_blank" rel="noreferrer">
            Three.js documentation ↗
          </a>
          <a href="https://r3f.docs.pmnd.rs/api/hooks" target="_blank" rel="noreferrer">
            React Three Fiber hooks ↗
          </a>
        </>
      )}
      {gsap && (
        <a href="https://gsap.com/docs/v3/" target="_blank" rel="noreferrer">
          GSAP documentation ↗
        </a>
      )}
      <a
        href={
          e.engine === 'Canvas'
            ? 'https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial'
            : 'https://developer.mozilla.org/en-US/docs/Web/CSS'
        }
        target="_blank"
        rel="noreferrer"
      >
        MDN {e.engine === 'Canvas' ? 'Canvas tutorial' : 'CSS reference'} ↗
      </a>
      <a href="https://tympanus.net/codrops/hub/tutorials/" target="_blank" rel="noreferrer">
        Codrops tutorials ↗
      </a>
    </div>
  )
}
