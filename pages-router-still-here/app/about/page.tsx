import Link from 'next/link'

export default function Page() {
  // Server Component なので、ログはサーバのターミナルにだけ出る
  console.log('[about] Server Component を実行')

  return (
    <main>
      <h1>App Router のページ</h1>
      <Link href="/">Pages Router のトップへ</Link>
    </main>
  )
}
