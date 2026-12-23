// 直した形：node:http で取る
import { CMS_URL, type Article } from './article'
import { getJson } from './get-json'

export function getArticles() {
  return getJson<Article[]>(`${CMS_URL}/articles`)
}

export function getArticle(slug: string) {
  return getJson<Article | null>(`${CMS_URL}/articles/${slug}`)
}
