import type { Metadata } from 'next'
import Link from 'next/link'
import './globals.css'

export const metadata: Metadata = {
  title: 'routing-and-layouts',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="ja">
      <body>
        <header>
          <nav>
            <Link href="/">トップ</Link> | <Link href="/blog">ブログ（Link）</Link> |{' '}
            {/* 比較のため、わざと a タグを使う */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/blog">ブログ（a タグ）</a>
          </nav>
          <label>
            レイアウトのメモ欄：
            <input placeholder="何か入力してからリンクを押す" />
          </label>
        </header>
        {children}
      </body>
    </html>
  )
}
