import { now } from '@/lib/now'

export default async function Page() {
  const res = await fetch('http://localhost:4000/time', { cache: 'no-store' })
  const { time }: { time: string } = await res.json()

  return (
    <p>
      API の時刻：{time} / 作った時刻：{now()}
    </p>
  )
}
