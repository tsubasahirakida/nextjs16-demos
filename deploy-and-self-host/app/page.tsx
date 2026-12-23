import Link from 'next/link'

export default function Page() {
  return (
    <main>
      <h1>どこで動かすか</h1>
      <ul>
        <li>
          <Link href="/blog/1">記事1（generateStaticParams）</Link>
        </li>
        <li>
          <Link href="/news">お知らせ（再検証の対象）</Link>
        </li>
        <li>
          {/* 静的エクスポートでは作らないので、ただのリンクにする */}
          <a href="/runtime">環境変数（実行時に読む）</a>
        </li>
      </ul>
    </main>
  )
}
