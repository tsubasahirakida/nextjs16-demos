import { Suspense } from 'react'
import { Profile, Report } from '../sections'

export default function Page() {
  return (
    <>
      <h1>Suspense を2つ</h1>
      <Suspense fallback={<p>利用者を読み込み中…</p>}>
        <Profile />
      </Suspense>
      <Suspense fallback={<p>集計を読み込み中…</p>}>
        <Report />
      </Suspense>
    </>
  )
}
