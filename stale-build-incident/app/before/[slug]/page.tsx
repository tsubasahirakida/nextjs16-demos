import { notFound } from 'next/navigation'
import { getArticle, getArticles } from '@/lib/articles-fetch'

export async function generateStaticParams() {
  const articles = await getArticles()
  return articles.map((article) => ({ slug: article.slug }))
}

export default async function Page({ params }: PageProps<'/before/[slug]'>) {
  const { slug } = await params
  const article = await getArticle(slug)
  if (!article) {
    notFound()
  }

  return (
    <main>
      <h1>{article.title}</h1>
      <p>slug：{article.slug}</p>
    </main>
  )
}
