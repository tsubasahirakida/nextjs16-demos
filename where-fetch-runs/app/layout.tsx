import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'where-fetch-runs',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  )
}
