import type { Metadata } from 'next'
import Link from 'next/link'
import './globals.css'

export const metadata: Metadata = {
  title: 'cache-components-basics',
}

const links = [
  '/uncached',
  '/use-cache',
  '/seconds',
  '/key',
  '/component',
  '/user',
  '/react-cache',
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
