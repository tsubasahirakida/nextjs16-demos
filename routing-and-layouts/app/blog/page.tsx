import Link from 'next/link'
import { getPosts } from '@/lib/posts'

export default function Page() {
  return (
    <ul>
      {getPosts().map((post) => (
        <li key={post.slug}>
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </li>
      ))}
      <li>
        <Link href="/blog/unknown">存在しない記事</Link>
      </li>
      <li>
        <Link href="/blog/error">読み込みに失敗する記事</Link>
      </li>
    </ul>
  )
}
