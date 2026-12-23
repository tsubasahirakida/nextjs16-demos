import { getRevalidate } from '@/lib/requests'

export default async function Page() {
  return <p>revalidate：{await getRevalidate()}</p>
}
