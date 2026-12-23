import type { Metadata } from 'next'
import Link from 'next/link'
import './globals.css'

export const metadata: Metadata = {
  title: 'fetch-cache-options',
}

const links = [
  '/default',
  '/force-cache',
  '/revalidate',
  '/no-store',
  '/all',
  '/key',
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
