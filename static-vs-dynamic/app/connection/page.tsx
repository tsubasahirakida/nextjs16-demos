import { connection } from 'next/server'
import { now } from '@/lib/now'

export default async function Page() {
  await connection()

  return <p>作った時刻：{now()}</p>
}
