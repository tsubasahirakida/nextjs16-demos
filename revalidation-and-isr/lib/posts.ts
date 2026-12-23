export type Post = {
  id: string
  title: string
  version: number
}

const API_URL = 'http://localhost:4000'

export async function getPosts(): Promise<Post[]> {
  const res = await fetch(`${API_URL}/posts`, {
    cache: 'force-cache',
    next: { tags: ['posts'] },
  })
  return res.json()
}

export async function getPost(id: string): Promise<Post | null> {
  const res = await fetch(`${API_URL}/posts/${id}`, {
    cache: 'force-cache',
    next: { tags: ['posts', `post-${id}`] },
  })
  if (res.status === 404) {
    return null
  }
  return res.json()
}
