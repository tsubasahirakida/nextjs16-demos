import { now } from '@/lib/now'

export const dynamic = 'force-dynamic'

export default function Page() {
  return <p>作った時刻：{now()}</p>
}
