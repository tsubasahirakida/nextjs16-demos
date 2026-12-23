import { io } from 'next/cache'
import { Suspense } from 'react'

async function Now() {
  await io()
  return <p>生成した時刻：{new Date().toLocaleTimeString('ja-JP')}</p>
}

export default function Page() {
  return (
    <Suspense fallback={<p>読み込み中…</p>}>
      <Now />
    </Suspense>
  )
}
