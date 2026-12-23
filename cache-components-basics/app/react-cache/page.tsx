import { cacheLife } from 'next/cache'
import { connection } from 'next/server'
import { cache, Suspense } from 'react'

// 1回のレンダリングの中で共有する入れ物
const getStore = cache(() => ({ name: '（空）' }))

async function CachedChild() {
  'use cache'
  cacheLife('hours')
  return <p>use cache の中：{getStore().name}</p>
}

function Child() {
  return <p>ふつうのコンポーネント：{getStore().name}</p>
}

async function Parent() {
  await connection()
  getStore().name = '親が入れた値'

  return (
    <>
      <Child />
      <CachedChild />
    </>
  )
}

export default function Page() {
  return (
    <main>
      <Suspense fallback={<p>読み込み中…</p>}>
        <Parent />
      </Suspense>
    </main>
  )
}
