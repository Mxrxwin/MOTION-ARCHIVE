import { Suspense } from 'react'
import Archive from '@/components/Archive'
import { pageMeta } from '@/site'
import { registry } from '@/effects/registry'
export const metadata = pageMeta(
  '/components',
  'React Animation Components — Motion Archive',
  'Preview and customize ' +
    registry.length +
    ' interactive React effects. Filter by technique, copy TypeScript code and save your favorite examples.',
)
export default function Components() {
  return (
    <Suspense fallback={<h1 className="frame">Components</h1>}>
      <Archive />
    </Suspense>
  )
}
