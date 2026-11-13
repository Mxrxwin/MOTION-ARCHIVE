import Header from '@/components/Header'
import './globals.css'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import type { ReactNode } from 'react'
import { origin } from '@/site'
export const metadata = { metadataBase: new URL(origin) }
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={GeistSans.variable + ' ' + GeistMono.variable}>
      <body>
        <Header /> {children}
      </body>
    </html>
  )
}
