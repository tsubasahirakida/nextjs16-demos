import { notFound } from 'next/navigation'
import { getPost, getPosts } from '@/lib/posts'

export async function generateStaticParams() {
  const posts = await getPosts()
  return posts.map((post) => ({ id: post.id }))
}

export default async function Page({ params }: PageProps<'/blog/[id]'>) {
  const { id } = await params
  const post = await getPost(id)
  if (!post) {
    notFound()
  }

  return (
    <p>
      {post.title}（第{post.version}版）
    </p>
  )
}
