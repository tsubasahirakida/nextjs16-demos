// 事故の形：キャッシュのオプションを付けない fetch
import { CMS_URL, type Article } from './article'

export async function getArticles(): Promise<Article[]> {
  const res = await fetch(`${CMS_URL}/articles`)
  return res.json()
}

export async function getArticle(slug: string): Promise<Article | null> {
  const res = await fetch(`${CMS_URL}/articles/${slug}`)
  if (res.status === 404) {
    return null
  }
  return res.json()
}
