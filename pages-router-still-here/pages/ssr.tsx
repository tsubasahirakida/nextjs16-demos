import type {
  GetServerSidePropsContext,
  InferGetServerSidePropsType,
} from 'next'
import { now } from '@/lib/now'

export async function getServerSideProps({ query }: GetServerSidePropsContext) {
  console.log('[ssr] getServerSideProps を実行')
  // ?name=a&name=b のように重ねると配列になるので、文字列のときだけ使う
  const visitor = typeof query.name === 'string' ? query.name : 'ゲスト'

  return { props: { visitor, createdAt: now() } }
}

export default function Page({
  visitor,
  createdAt,
}: InferGetServerSidePropsType<typeof getServerSideProps>) {
  return (
    <main>
      <h1>SSR</h1>
      <p>こんにちは、{visitor} さん</p>
      <p>データを作った時刻：{createdAt}</p>
    </main>
  )
}
