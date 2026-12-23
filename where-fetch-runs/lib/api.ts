import 'server-only'

export const API_URL = process.env.API_URL ?? 'http://localhost:4000'
// デモなので既定値を書いている。実際のキーは .env.local に置き、コミットしない
const API_KEY = process.env.API_KEY ?? 'demo-secret-key'

export type Post = {
  id: string
  title: string
}

export async function getPosts(): Promise<Post[]> {
  const res = await fetch(`${API_URL}/posts`, {
    headers: { 'X-API-KEY': API_KEY },
  })
  if (!res.ok) {
    throw new Error(`記事の取得に失敗しました：${res.status}`)
  }
  return res.json()
}

export async function getNotices(): Promise<string[]> {
  const res = await fetch(`${API_URL}/notices`)
  if (!res.ok) {
    throw new Error(`お知らせの取得に失敗しました：${res.status}`)
  }
  return res.json()
}
