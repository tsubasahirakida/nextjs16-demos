import type { InferGetStaticPropsType } from 'next'
import { now } from '@/lib/now'

export async function getStaticProps() {
  console.log('[isr] getStaticProps を実行')
  // 作ってから10秒たったら、次のアクセスをきっかけに作り直す
  return { props: { createdAt: now() }, revalidate: 10 }
}

export default function Page({
  createdAt,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <main>
      <h1>ISR</h1>
      <p>データを作った時刻：{createdAt}</p>
    </main>
  )
}
