import { useEffect, useState } from 'react'
import { now } from '@/lib/now'

export default function Page() {
  const [time, setTime] = useState<string | null>(null)

  useEffect(() => {
    // API からの取得の代わりに、0.5秒待ってから時刻を入れる
    const id = setTimeout(() => setTime(now()), 500)
    return () => clearTimeout(id)
  }, [])

  return (
    <main>
      <h1>CSR</h1>
      <p>中身を作った時刻：{time ?? '取得中…'}</p>
    </main>
  )
}
