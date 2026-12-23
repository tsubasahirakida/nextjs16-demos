import type { InferGetStaticPropsType } from 'next'
import { now } from '@/lib/now'

export async function getStaticProps() {
  console.log('[ssg] getStaticProps を実行')
  return { props: { createdAt: now() } }
}

export default function Page({
  createdAt,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  // この行は、サーバとブラウザの両方で実行される
  console.log('[ssg] コンポーネントを実行')

  return (
    <main>
      <h1>SSG</h1>
      <p>データを作った時刻：{createdAt}</p>
    </main>
  )
}
