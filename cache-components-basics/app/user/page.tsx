import { cacheLife } from 'next/cache'
import { cookies } from 'next/headers'
import { Suspense } from 'react'
import { getTime } from '@/lib/get-time'

async function Greeting() {
  // cookie は 'use cache' の外で読む
  const user = (await cookies()).get('user')?.value ?? 'guest'

  async function load() {
    'use cache'
    cacheLife('hours')
    // 外側の user を読んでいる。読んだ値はキーに入る
    return `${user} さんの表示 ${await getTime('user')}`
  }

  return <p>{await load()}</p>
}

export default function Page() {
  return (
    <main>
      <Suspense fallback={<p>読み込み中…</p>}>
        <Greeting />
      </Suspense>
    </main>
  )
}
