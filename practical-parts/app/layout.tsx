import type { Metadata } from 'next'
import { Noto_Sans_JP } from 'next/font/google'
import Script from 'next/script'
import './globals.css'

const notoSansJp = Noto_Sans_JP({
  weight: '400',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  metadataBase: new URL('https://example.com'),
  title: {
    default: '部品のデモ',
    template: '%s | 部品のデモ',
  },
  description: '画像、フォント、メタデータを確かめるデモ',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="ja" className={notoSansJp.className}>
      <body>
        {children}
        <Script src="/analytics.js" strategy="lazyOnload" />
      </body>
    </html>
  )
}
