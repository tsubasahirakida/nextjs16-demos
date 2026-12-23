import Head from 'next/head'
import Link from 'next/link'

export default function Page() {
  return (
    <main>
      <Head>
        <title>pages-router-still-here</title>
      </Head>
      <h1>Pages Router のデモ</h1>
      <ul>
        <li>
          <Link href="/csr">CSR</Link>
        </li>
        <li>
          <Link href="/ssg">SSG</Link>
        </li>
        <li>
          <Link href="/isr">ISR</Link>
        </li>
        <li>
          <Link href="/ssr">SSR</Link>
        </li>
        <li>
          <Link href="/posts">記事の一覧</Link>
        </li>
        <li>
          <Link href="/about">App Router のページ</Link>
        </li>
      </ul>
    </main>
  )
}
