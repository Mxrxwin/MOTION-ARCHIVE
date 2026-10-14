'use client'
import { useEffect, useState } from 'react'
import { Copy, Check } from 'lucide-react'
import type { Effect, Values } from '@/effects/types'
import s from './CodeWindow.module.css'
type FileSource = { name: string; html: string; text: string }
export function CopyButton({ text, label = 'Copy' }: { text: string | (() => string); label?: string }) {
  const [status, set] = useState('')
  useEffect(() => {
    if (!status) return
    const id = setTimeout(() => set(''), 2400)
    return () => clearTimeout(id)
  }, [status])
  return (
    <button
      className={'row ' + s.copy}
      aria-live="polite"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(typeof text === 'function' ? text() : text)
          set('Copied')
        } catch {
          set('Copy failed. Select text.')
        }
      }}
    >
      {status === 'Copied' ? <Check size={14} /> : <Copy size={14} />}
      {status || label}
    </button>
  )
}
export function CodeWindow({ slug, short = false }: { slug: string; short?: boolean }) {
  const [files, load] = useState<FileSource[]>([]),
    [index, select] = useState(0),
    [error, fail] = useState(false)
  useEffect(() => {
    const controller = new AbortController()
    fetch('/source/' + slug + '.json', { signal: controller.signal })
      .then((r) => r.json())
      .then(load)
      .catch(() => {
        if (!controller.signal.aborted) fail(true)
      })
    return () => controller.abort()
  }, [slug])
  const file = files[index]
  if (!file)
    return <p role="status">{error ? 'Source unavailable. Reload to retry.' : 'Loading source…'}</p>
  return (
    <div className={s.window}>
      <div className={'row ' + s.head}>
        <i aria-hidden />
        <div className={s.files}>
          {files.map((f, i) => (
            <button key={f.name} aria-pressed={index === i} onClick={() => select(i)}>
              {f.name}
            </button>
          ))}
        </div>
        <CopyButton text={file.text} label="Copy file" />
      </div>
      <div className={s.body} data-short={short} dangerouslySetInnerHTML={{ __html: file.html }} />
      {!short && (
        <div className={'row ' + s.bottom}>
          <span>{file.name.split('.').pop()?.toUpperCase()}</span>
          <CopyButton
            label="Copy all files"
            text={files.map((f) => '// File ' + f.name + '\n' + f.text).join('\n')}
          />
        </div>
      )}
    </div>
  )
}
export function Implementation({ effect: e, values }: { effect: Effect; values: Values }) {
  const install =
    'npm install ' +
    e.dependencies.join(' ') +
    (e.engine === 'WebGL' ? ' && npm install -D @types/three' : '')
  const usage = `'use client'
import Effect from './${e.slug}'

export default function Example() {
  return (
    <div style={{ height: 360 }}>
      <Effect
${Object.entries(values)
  .map(([key, v]) => '        ' + key + '={' + JSON.stringify(v) + '}')
  .join('\n')}
      />
    </div>
  )
}`
  return (
    <div className={s.implementation}>
      {e.dependencies.length ? (
        <>
          <div className="row">
            Install <CopyButton text={install} />
          </div>
          <pre>{install}</pre>
        </>
      ) : (
        <p>Requires React only.</p>
      )}
      <CodeWindow slug={e.slug} />
      <div className="row">
        Usage <CopyButton text={usage} />
      </div>
      <pre>{usage}</pre>
    </div>
  )
}
