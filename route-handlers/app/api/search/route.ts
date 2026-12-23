import type { NextRequest } from 'next/server'
import { getPosts } from '@/lib/posts'

export async function GET(request: NextRequest) {
  const q = (request.nextUrl.searchParams.get('q') ?? '').slice(0, 50)
  if (q === '') {
    return Response.json([])
  }

  const posts = await getPosts()
  return Response.json(posts.filter((post) => post.title.includes(q)))
}
