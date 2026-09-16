import Header from '@/components/Header'
import './globals.css'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import type { ReactNode } from 'react'
export const metadata = {
  title: 'Motion Archive',
  description:
    'A living archive of interactive graphics, web animation and creative frontend techniques.',
}
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={GeistSans.variable + ' ' + GeistMono.variable}>
      <body>
        <Header /> {children}
      </body>
    </html>
  )
}
