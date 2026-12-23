import { notFound } from 'next/navigation'
import { getArticle, getArticles } from '@/lib/articles-http'

export async function generateStaticParams() {
  const articles = await getArticles()
  return articles.map((article) => ({ slug: article.slug }))
}

export default async function Page({ params }: PageProps<'/after/[slug]'>) {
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
