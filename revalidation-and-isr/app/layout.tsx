import type { Metadata } from 'next'
import Link from 'next/link'
import './globals.css'

export const metadata: Metadata = {
  title: 'revalidation-and-isr',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="ja">
      <body>
        <nav>
          <Link href="/blog" prefetch={false}>
            /blog
          </Link>{' '}
          <Link href="/news" prefetch={false}>
            /news
          </Link>
        </nav>
        {children}
      </body>
    </html>
  )
}
