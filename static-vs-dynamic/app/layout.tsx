import type { Metadata } from 'next'
import Link from 'next/link'
import './globals.css'

export const metadata: Metadata = {
  title: 'static-vs-dynamic',
}

const links = [
  '/static',
  '/cookies',
  '/headers',
  '/search',
  '/connection',
  '/force-dynamic',
  '/no-store',
  '/blog/hello',
  '/docs/hello',
]

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="ja">
      <body>
        <nav>
          {links.map((href) => (
            <Link key={href} href={href} prefetch={false}>
              {href}{' '}
            </Link>
          ))}
        </nav>
        {children}
      </body>
    </html>
  )
}
