export type Post = {
  id: string
  title: string
}

export async function getPosts(): Promise<Post[]> {
  const res = await fetch('http://localhost:4000/posts', {
    cache: 'force-cache',
    next: { tags: ['posts'] },
  })
  return res.json()
}
