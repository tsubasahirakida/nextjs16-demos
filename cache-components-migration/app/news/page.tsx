import { cacheLife } from 'next/cache'

async function countNews() {
  'use cache'
  // 前の版の revalidate = 30 に合わせる
  cacheLife({ revalidate: 30 })
  const res = await fetch('http://localhost:4000/posts?from=news')
  const posts: { id: string }[] = await res.json()
  return posts.length
}

export default async function Page() {
  return <p>記事は{await countNews()}件です</p>
}
