import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import { findItem } from '@/lib/items'

async function Item({ id }: { id: string }) {
  const item = await findItem(id)
  if (!item) {
    notFound()
  }
  return <h1>{item.name}</h1>
}

export default async function Page({ params }: PageProps<'/status-late/[id]'>) {
  const { id } = await params

  return (
    <Suspense fallback={<p>商品を読み込み中…</p>}>
      <Item id={id} />
    </Suspense>
  )
}
