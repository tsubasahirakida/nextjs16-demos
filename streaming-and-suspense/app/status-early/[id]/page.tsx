import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import { findItem } from '@/lib/items'
import { Report } from '../../sections'

export default async function Page({ params }: PageProps<'/status-early/[id]'>) {
  const { id } = await params
  // Suspense の外で、先に存在を確かめる
  const item = await findItem(id)
  if (!item) {
    notFound()
  }

  return (
    <>
      <h1>{item.name}</h1>
      <Suspense fallback={<p>集計を読み込み中…</p>}>
        <Report />
      </Suspense>
    </>
  )
}
