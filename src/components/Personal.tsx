'use client'
import { useState, useSyncExternalStore, useRef } from 'react'
import { Bookmark, X } from 'lucide-react'
import s from './Archive.module.css'
const key = 'motion-archive:v1'
const blank = { id: '', title: '', url: '', tags: '', notes: '', approach: '', snippet: '' }
type RecordItem = typeof blank
type Data = { version: 1; saved: string[]; notes: Record<string, string>; references: RecordItem[] }
const empty: Data = { version: 1, saved: [], notes: {}, references: [] }
function validURL(url: string) {
  try {
    return ['http:', 'https:'].includes(new URL(url).protocol)
  } catch {
    return false
  }
}
function parse(text: string): Data {
  const obj = JSON.parse(text)
  if (
    obj?.version !== 1 ||
    !Array.isArray(obj.saved) ||
    !obj.saved.every((id: unknown) => typeof id === 'string') ||
    !obj.notes ||
    typeof obj.notes !== 'object' ||
    Array.isArray(obj.notes) ||
    !Object.values(obj.notes).every((n) => typeof n === 'string') ||
    !Array.isArray(obj.references) ||
    !obj.references.every(
      (r: RecordItem) =>
        r &&
        Object.keys(blank).every((k) => typeof r[k as keyof RecordItem] === 'string') &&
        r.title.trim() &&
        r.id &&
        validURL(r.url),
    ) ||
    new Set(obj.references.map((r: RecordItem) => r.id)).size !== obj.references.length
  )
    throw Error('Invalid archive')
  return {
    version: 1,
    saved: [...new Set<string>(obj.saved)],
    notes: obj.notes,
    references: obj.references,
  }
}
let cached: string | null = null,
  data = empty
function snapshot() {
  try {
    const text = localStorage.getItem(key)
    if (text !== cached) {
      cached = text
      data = text ? parse(text) : empty
    }
    return data
  } catch {
    data = empty
    return empty
  }
}
function listen(fn: () => void) {
  window.addEventListener('storage', fn)
  window.addEventListener(key, fn)
  return () => {
    window.removeEventListener('storage', fn)
    window.removeEventListener(key, fn)
  }
}
export function useArchive() {
  return useSyncExternalStore(listen, snapshot, () => empty)
}
function save(change: Partial<Data>) {
  try {
    localStorage.setItem(key, JSON.stringify({ ...snapshot(), ...change }))
    window.dispatchEvent(new Event(key))
    return true
  } catch {
    alert('Unable to save. Check storage access and available space.')
    return false
  }
}
export function Favorite({ id, title }: { id: string; title: string }) {
  const { saved } = useArchive()
  const active = saved.includes(id)
  return (
    <button
      className={'icon ' + s.favorite}
      aria-label={(active ? 'Unsave ' : 'Save ') + title}
      aria-pressed={active}
      onClick={() => save({ saved: active ? saved.filter((i) => i !== id) : [...saved, id] })}
    >
      <Bookmark size={17} fill={active ? 'currentColor' : 'none'} />
    </button>
  )
}
export function Notes({ id }: { id: string }) {
  const { notes } = useArchive()
  return (
    <label className={s.notes}>
      Personal notes
      <textarea
        rows={7}
        placeholder="Add a note about this effect…"
        value={notes[id] ?? ''}
        onChange={(e) => save({ notes: { ...notes, [id]: e.target.value } })}
      />
      <small>Saved automatically in this browser.</small>
    </label>
  )
}
export function References() {
  const dialog = useRef<HTMLDialogElement>(null)
  const archive = useArchive()
  const records = archive.references
  const [draft, edit] = useState<RecordItem | null>(null),
    [query, search] = useState('')
  const [error, message] = useState('')
  return (
    <>
      <button
        onClick={() => {
          edit(null)
          message('')
          search('')
          dialog.current?.showModal()
        }}
      >
        My references<span>{records.length}</span>
      </button>
      <dialog className={s.references} ref={dialog} aria-labelledby="references-title">
        <div className="row">
          <h2 id="references-title">My references</h2>
          <button className="icon" aria-label="Close references" onClick={() => dialog.current?.close()}>
            <X size={18} />
          </button>
        </div>
        {draft ? (
          <form
            onSubmit={(event) => {
              event.preventDefault()
              if (!draft.title.trim() || !validURL(draft.url)) {
                message('Enter a title and an HTTP or HTTPS link.')
                return
              }
              const item = { ...draft, id: draft.id || crypto.randomUUID() }
              if (save({ references: [item, ...records.filter((r) => r.id !== item.id)] })) {
                edit(null)
                search('')
                message('')
              }
            }}
          >
            {(['title', 'url', 'tags', 'notes', 'approach', 'snippet'] as const).map((k) => {
              const props = {
                value: draft[k],
                onChange: (e: { target: { value: string } }) => edit({ ...draft, [k]: e.target.value }),
              }
              return (
                <label key={k}>
                  {
                    {
                      title: 'Title',
                      url: 'URL',
                      tags: 'Tags',
                      notes: 'Notes',
                      approach: 'Implementation approach',
                      snippet: 'Code snippet',
                    }[k]
                  }
                  {['title', 'url', 'tags'].includes(k) ? (
                    <input {...props} required={k !== 'tags'} type={k === 'url' ? 'url' : 'text'} />
                  ) : (
                    <textarea {...props} rows={k === 'snippet' ? 5 : 2} />
                  )}
                </label>
              )
            })}
            <div className="row">
              <button className="action primary">Save reference</button>
              <button
                type="button"
                onClick={() => {
                  edit(null)
                  message('')
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <>
            <p>Saved in this browser. Snippets are displayed as plain text.</p>
            <div className="row">
              <button
                className="action"
                onClick={() => {
                  edit(blank)
                  message('')
                }}
              >
                Add reference
              </button>
              <a
                download="motion-archive.json"
                href={
                  'data:application/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(archive))
                }
              >
                Export JSON
              </a>
              <label className={s.upload}>
                Import JSON
                <input
                  type="file"
                  accept=".json"
                  onChange={async (e) => {
                    const file = e.target.files?.[0]
                    e.target.value = ''
                    if (!file) return
                    try {
                      const imported = parse(await file.text())
                      if (
                        confirm('Replace saved effects, notes and references with this archive?') &&
                        save(imported)
                      )
                        message('Archive imported.')
                    } catch {
                      message('This file is not a valid Motion Archive backup.')
                    }
                  }}
                />
              </label>
            </div>
            <input
              type="search"
              aria-label="Search references"
              placeholder="Search references…"
              value={query}
              onChange={(e) => search(e.target.value)}
            />
            {records
              .filter((r) => Object.values(r).join(' ').toLowerCase().includes(query.toLowerCase()))
              .map((r) => (
                <article key={r.id}>
                  <a href={r.url} target="_blank" rel="noopener noreferrer">
                    {r.title} ↗
                  </a>
                  <p>{r.tags}</p>
                  <p>{r.notes}</p>
                  <p>{r.approach}</p>
                  {r.snippet && <pre>{r.snippet}</pre>}
                  <div className="row">
                    <button
                      onClick={() => {
                        edit(r)
                        message('')
                      }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => {
                        if (confirm('Delete this reference?'))
                          save({ references: records.filter((v) => v.id !== r.id) })
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
          </>
        )}
        <p role="status">{error}</p>
      </dialog>
    </>
  )
}
