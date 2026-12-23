import { getPosts } from '@/lib/posts'
import SearchBox from './search-box'

export default async function Page() {
  const posts = await getPosts()

  return (
    <main>
      <h1>記事の一覧</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
      {/* Route Handler へのリンクは <Link> ではなく <a> を使う */}
      <p>
        <a href="/rss.xml">RSS</a> / <a href="/posts.csv">CSV をダウンロード</a>
      </p>
      <SearchBox />
    </main>
  )
}
