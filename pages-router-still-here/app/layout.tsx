import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'about（App Router）',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  )
}
