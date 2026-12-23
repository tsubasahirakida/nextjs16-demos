import type { Metadata } from 'next'
import Link from 'next/link'
import './globals.css'

export const metadata: Metadata = {
  title: 'rendering-methods',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="ja">
      <body>
        <nav>
          <Link href="/csr">CSR</Link> | <Link href="/ssg">SSG</Link> |{' '}
          <Link href="/isr">ISR</Link> | <Link href="/ssr">SSR</Link> |{' '}
          <Link href="/dynamic">ダイナミック</Link>
        </nav>
        {children}
      </body>
    </html>
  )
}
