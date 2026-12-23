import type { Metadata } from 'next'
import Link from 'next/link'
import { getCurrentUser } from '@/lib/dal'
import { login } from './actions'
import './globals.css'

export const metadata: Metadata = {
  title: 'user-data-leak',
}

export default async function RootLayout({ children }: LayoutProps<'/'>) {
  const user = await getCurrentUser()

  return (
    <html lang="ja">
      <body>
        <header>
          <p>ログイン中：{user ?? 'なし'}</p>
          <form action={login}>
            <button name="user" value="alice">
              alice
            </button>{' '}
            <button name="user" value="bob">
              bob
            </button>
          </form>
          <p>
            <Link href="/">直した版</Link> |{' '}
            <Link href="/module">モジュールの変数</Link> |{' '}
            <Link href="/unstable">unstable_cache</Link> |{' '}
            <Link href="/force-cache">force-cache</Link> |{' '}
            <Link href="/props">props</Link>
          </p>
        </header>
        <main>{children}</main>
      </body>
    </html>
  )
}
