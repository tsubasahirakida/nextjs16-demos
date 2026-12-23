import { now } from '@/lib/now'

function TimeCard({ route }: { route: string }) {
  const createdAt = now()
  console.log(`[${route}] HTML を作りました：${createdAt}`)

  return <p>HTML を作った時刻：{createdAt}</p>
}

export default TimeCard
