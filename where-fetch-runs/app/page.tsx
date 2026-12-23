import { Suspense } from 'react'
import { connection } from 'next/server'
import { API_URL, getNotices } from '@/lib/api'
import BrowserFetch from './browser-fetch'
import Notices from './notices'
import PostCount from './post-count'
import PostList from './post-list'

export default async function Page() {
  // ビルド時ではなく、リクエストが来てからレンダリングする
  await connection()

  // await せずに、Promise のまま Client Component に渡す
  const notices = getNotices()

  return (
    <main>
      <h1>fetch はどこで動くか</h1>

      <h2>Server Component の fetch</h2>
      <PostCount />
      <PostList />

      <h2>サーバで始めた取得を、use で読む</h2>
      <Suspense fallback={<p>お知らせを読み込み中…</p>}>
        <Notices notices={notices} />
      </Suspense>

      <h2>ブラウザの fetch</h2>
      <BrowserFetch apiUrl={API_URL} />
    </main>
  )
}
