import { cacheLife, cacheTag } from 'next/cache'

export type Post = {
  id: string
  title: string
  version: number
}

const API_URL = 'http://localhost:4000'

export async function getPosts(): Promise<Post[]> {
  'use cache'
  cacheLife('max')
  cacheTag('posts')
  const res = await fetch(`${API_URL}/posts`)
  return res.json()
}

export async function getPost(id: string): Promise<Post | null> {
  'use cache'
  cacheLife('max')
  cacheTag('posts', `post-${id}`)
  const res = await fetch(`${API_URL}/posts/${id}`)
  if (res.status === 404) {
    return null
  }
  return res.json()
}
