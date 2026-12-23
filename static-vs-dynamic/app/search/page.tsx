import { now } from '@/lib/now'

export default async function Page({ searchParams }: PageProps<'/search'>) {
  const { q } = await searchParams

  return (
    <p>
      検索語：{typeof q === 'string' ? q : 'なし'} / 作った時刻：{now()}
    </p>
  )
}
