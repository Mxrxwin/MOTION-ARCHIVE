import type { ReactNode } from 'react'
export const metadata = {
  title: 'Motion Archive',
  description:
    'A living archive of interactive graphics, web animation and creative frontend techniques.',
}
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
