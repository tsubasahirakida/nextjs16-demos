export type Post = {
  id: string
  title: string
}

const API_URL = process.env.API_URL ?? 'http://localhost:4000'

export async function getPosts(): Promise<Post[]> {
  const res = await fetch(`${API_URL}/posts`)
  return res.json()
}

export async function getPost(id: string): Promise<Post | null> {
  const res = await fetch(`${API_URL}/posts/${id}`)
  if (res.status === 404) {
    return null
  }
  return res.json()
}
