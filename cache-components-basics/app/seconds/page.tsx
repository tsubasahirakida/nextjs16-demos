import { Suspense } from 'react'
import { getSecondsTime } from '@/lib/cached'

async function Now() {
  return <p>seconds：{await getSecondsTime()}</p>
}

export default function Page() {
  return (
    <main>
      <h1>寿命が短いキャッシュ</h1>
      <Suspense fallback={<p>読み込み中…</p>}>
        <Now />
      </Suspense>
    </main>
  )
}
