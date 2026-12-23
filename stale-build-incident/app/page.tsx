import Link from 'next/link'

export default function Page() {
  return (
    <main>
      <h1>再ビルドしても古い記事が残る</h1>
      <ul>
        <li>
          <Link href="/before" prefetch={false}>
            /before（オプションなしの fetch）
          </Link>
        </li>
        <li>
          <Link href="/after" prefetch={false}>
            /after（node:http）
          </Link>
        </li>
      </ul>
    </main>
  )
}
