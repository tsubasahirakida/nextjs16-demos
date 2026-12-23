import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPost, POSTS } from '@/lib/posts'

export function generateStaticParams() {
  return POSTS.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({
  params,
}: PageProps<'/posts/[slug]'>): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) {
    notFound()
  }
  return {
    title: post.title,
    alternates: { canonical: `/posts/${slug}` },
  }
}

export default async function Page({ params }: PageProps<'/posts/[slug]'>) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) {
    notFound()
  }
  return (
    <>
      <h1>{post.title}</h1>
      <p>更新日：{post.updatedAt}</p>
    </>
  )
}
