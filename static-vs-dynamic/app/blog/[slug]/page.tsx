import { notFound } from 'next/navigation'
import { now } from '@/lib/now'
import { findPost, posts } from '@/lib/posts'

// ビルド時に作る slug を返す。ここでは最初の2件だけ
export function generateStaticParams() {
  return posts.slice(0, 2).map((post) => ({ slug: post.slug }))
}

export default async function Page({ params }: PageProps<'/blog/[slug]'>) {
  const { slug } = await params
  console.log(`[blog] ${slug} を作ります`)
  const post = findPost(slug)
  if (!post) {
    notFound()
  }

  return (
    <p>
      {post.title} / 作った時刻：{now()}
    </p>
  )
}
