import { cookies } from 'next/headers'
import { now } from '@/lib/now'

export default async function Page() {
  const cookieStore = await cookies()
  const theme = cookieStore.get('theme')?.value ?? '未設定'

  return (
    <p>
      テーマ：{theme} / 作った時刻：{now()}
    </p>
  )
}
