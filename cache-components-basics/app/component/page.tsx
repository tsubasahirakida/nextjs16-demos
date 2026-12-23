import { cacheLife } from 'next/cache'
import { Suspense } from 'react'
import { getTime } from '@/lib/get-time'

async function CachedBox({ children }: { children: React.ReactNode }) {
  'use cache'
  cacheLife('hours')
  return (
    <section>
      <p>保存した部分：{await getTime('box')}</p>
      {children}
    </section>
  )
}

async function Now() {
  return <p>毎回の部分：{await getTime('uncached')}</p>
}

export default function Page() {
  return (
    <main>
      <CachedBox>
        <Suspense fallback={<p>読み込み中…</p>}>
          <Now />
        </Suspense>
      </CachedBox>
    </main>
  )
}
