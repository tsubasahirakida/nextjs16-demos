import { updateTag } from 'next/cache'
import { getCachedTime } from '@/lib/cached'

async function refresh() {
  'use server'
  // デモなので誰でも呼べる。実際のアプリでは、ここで利用者を確かめる（第11章）
  updateTag('time')
}

export default async function Page() {
  return (
    <main>
      <h1>use cache</h1>
      <p>use-cache：{await getCachedTime()}</p>
      <form action={refresh}>
        <button type="submit">最新の値にする</button>
      </form>
    </main>
  )
}
