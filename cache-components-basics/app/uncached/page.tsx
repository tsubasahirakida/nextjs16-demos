import { Suspense } from 'react'
import { getTime } from '@/lib/get-time'

async function Now() {
  return <p>uncached：{await getTime('uncached')}</p>
}

export default function Page() {
  return (
    <main>
      <h1>キャッシュしない</h1>
      <Suspense fallback={<p>読み込み中…</p>}>
        <Now />
      </Suspense>
    </main>
  )
}
