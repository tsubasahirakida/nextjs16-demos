import { getTime } from '@/lib/get-time'

export default async function Page() {
  const value = await getTime('revalidate', { next: { revalidate: 10 } })

  return <p>revalidate：{value}</p>
}
