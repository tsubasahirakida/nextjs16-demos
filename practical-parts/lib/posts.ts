import 'server-only'
import { cache } from 'react'

export const POSTS = [
  { slug: 'hello', title: 'はじめての記事', updatedAt: '2026-12-01' },
  { slug: 'next', title: '次の記事', updatedAt: '2026-12-20' },
]

// データベースの代わり。呼ばれた回数をターミナルで数える
export const getPost = cache(async (slug: string) => {
  console.log(`[posts] getPost(${slug})`)
  return POSTS.find((post) => post.slug === slug)
})
