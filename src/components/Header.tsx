'use client'
import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import { Bookmark } from 'lucide-react'
import s from './Header.module.css'
export const repo = 'https://github.com/Mxrxwin/MOTION-ARCHIVE'
export function Mark() {
  return (
    <Link className={s.brand} href="/" aria-label="Motion Archive home">
      <svg width="39" viewBox="0 0 40 32" aria-hidden>
        <path fill="currentColor" d="M0 29 11 3h8L8 29zm11 0L22 3h8L19 29zm11 0L33 3h7L30 29z" />
      </svg>
      <span>MOTION/ARCHIVE</span>
    </Link>
  )
}
function ActiveNav() {
  return <Nav saved={useSearchParams().has('saved')} />
}
export function Nav({ saved = false }) {
  const home = usePathname() === '/'
  return (
    <nav className={s.nav}>
      <Link href="/" aria-current={home ? 'page' : undefined}>
        Index
      </Link>
      <Link href="/components" aria-current={!home && !saved ? 'page' : undefined}>
        Components
      </Link>
      <Link href="/components?saved=1" aria-current={saved ? 'page' : undefined}>
        <Bookmark size={16} />
        Saved
      </Link>
    </nav>
  )
}
export default function Header() {
  return (
    <header className={s.header + ' frame'}>
      <Mark />
      <Suspense fallback={<Nav />}>
        <ActiveNav />
      </Suspense>
      <a className={s.git} href={repo} aria-label="Source on GitHub" target="_blank" rel="noreferrer">
        <svg viewBox="0 0 24 24" width={22} fill="currentColor" aria-hidden>
          <path d="M12 1a11 11 0 0 0-3.48 21.43c.55.1.75-.24.75-.53v-2.1c-3.06.66-3.71-1.3-3.71-1.3-.5-1.27-1.22-1.61-1.22-1.61-1-.69.08-.67.08-.67 1.1.08 1.69 1.13 1.69 1.13.98 1.68 2.58 1.2 3.21.91.1-.71.39-1.2.7-1.47-2.44-.28-5.01-1.22-5.01-5.44 0-1.2.43-2.19 1.13-2.96-.11-.28-.49-1.4.11-2.92 0 0 .92-.29 3.03 1.13 1.76-.48 3.66-.48 5.5 0 2.1-1.42 3.02-1.13 3.02-1.13.61 1.52.22 2.64.11 2.92.71.77 1.14 1.75 1.14 2.96 0 4.23-2.58 5.16-5.03 5.43.4.34.75 1 .75 2.04v3.08c0 .29.2.64.76.53A11 11 0 0 0 12 1Z" />
        </svg>
      </a>
    </header>
  )
}
