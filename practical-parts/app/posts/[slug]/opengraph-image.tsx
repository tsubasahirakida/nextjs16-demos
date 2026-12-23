import { ImageResponse } from 'next/og'
import { getPost, POSTS } from '@/lib/posts'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export function generateStaticParams() {
  return POSTS.map((post) => ({ slug: post.slug }))
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await getPost(slug)

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 72,
          color: 'white',
          background: '#1f2937',
        }}
      >
        {post?.title}
      </div>
    ),
    size,
  )
}
