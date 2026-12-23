import Link from 'next/link'
import { getPosts } from '@/lib/posts'
import { refreshPosts } from './actions'

export default async function Page() {
  const posts = await getPosts()

  return (
    <main>
      <h1>記事の一覧</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <Link href={`/blog/${post.id}`} prefetch={false}>
              {post.title}（第{post.version}版）
            </Link>
          </li>
        ))}
      </ul>
      <form action={refreshPosts}>
        <button type="submit">最新の内容にする</button>
      </form>
    </main>
  )
}
