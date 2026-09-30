import { Suspense } from 'react'
import Archive from '@/components/Archive'
export const metadata = { title: 'Components — Motion Archive' }
export default function Components() {
  return (
    <Suspense fallback={<h1 className="frame">Components</h1>}>
      <Archive />
    </Suspense>
  )
}
