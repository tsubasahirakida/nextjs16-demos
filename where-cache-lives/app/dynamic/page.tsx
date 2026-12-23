import { connection } from 'next/server'
import { getTime } from '@/lib/get-time'

export default async function Page() {
  // ビルド時にはレンダリングせず、リクエストを待つ
  await connection()
  const value = await getTime('dynamic', { cache: 'force-cache' })

  return <p>dynamic：{value}</p>
}
