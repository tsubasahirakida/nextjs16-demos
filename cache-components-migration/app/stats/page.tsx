import { cacheLife, cacheTag } from 'next/cache'
import { getPosts } from '@/lib/posts'

async function countPosts() {
  'use cache'
  cacheLife('minutes')
  cacheTag('posts')
  return (await getPosts()).length
}

export default async function Page() {
  return <p>記事の数：{await countPosts()}</p>
}
