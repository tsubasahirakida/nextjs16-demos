import { notFound } from 'next/navigation'
import { getPost } from '@/lib/posts'

export default async function Page({ params }: PageProps<'/blog/[slug]'>) {
  const { slug } = await params
  console.log(`[blog/[slug]] slug = ${slug}`)

  const post = await getPost(slug)
  if (!post) {
    notFound()
  }

  return (
    <article>
      <h3>{post.title}</h3>
      <p>{post.body}</p>
      <p>URL の slug：{slug}</p>
    </article>
  )
}
