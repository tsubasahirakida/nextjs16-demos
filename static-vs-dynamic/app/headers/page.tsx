import { headers } from 'next/headers'
import { now } from '@/lib/now'

export default async function Page() {
  const headerList = await headers()
  const language = headerList.get('accept-language') ?? '指定なし'

  return (
    <p>
      言語：{language} / 作った時刻：{now()}
    </p>
  )
}
