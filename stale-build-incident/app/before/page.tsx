import Link from 'next/link'
import { getArticles } from '@/lib/articles-fetch'

export default async function Page() {
  const articles = await getArticles()

  return (
    <main>
      <h1>記事の一覧（fetch）</h1>
      <ul>
        {articles.map((article) => (
          <li key={article.slug}>
            <Link href={`/before/${article.slug}`} prefetch={false}>
              {article.title}（{article.slug}）
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
