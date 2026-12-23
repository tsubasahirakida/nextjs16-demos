import type {
  GetStaticPaths,
  GetStaticPropsContext,
  InferGetStaticPropsType,
} from 'next'
import { getPost } from '@/lib/posts'

export const getStaticPaths: GetStaticPaths = async () => {
  return {
    // ビルド時に作るのは記事1だけ
    paths: [{ params: { id: '1' } }],
    // それ以外は、最初のアクセスで作り終えてから返す
    fallback: 'blocking',
  }
}

export async function getStaticProps({
  params,
}: GetStaticPropsContext<{ id: string }>) {
  const post = await getPost(params!.id)
  if (!post) {
    // revalidate を付けないと、404 が次のデプロイまで残る
    return { notFound: true as const, revalidate: 60 }
  }

  return { props: { post }, revalidate: 60 }
}

export default function Page({
  post,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <main>
      <h1>{post.title}</h1>
    </main>
  )
}
