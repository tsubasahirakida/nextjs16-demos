import { now } from '@/lib/now'

// generateStaticParams が返さない slug は 404 にする
export const dynamicParams = false

export function generateStaticParams() {
  return [{ slug: 'hello' }]
}

export default async function Page({ params }: PageProps<'/docs/[slug]'>) {
  const { slug } = await params

  return (
    <p>
      ドキュメント {slug} / 作った時刻：{now()}
    </p>
  )
}
