import { getNoStore } from '@/lib/requests'

export default async function Page() {
  return <p>no-store：{await getNoStore()}</p>
}
