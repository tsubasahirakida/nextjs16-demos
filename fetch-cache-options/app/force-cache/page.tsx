import { getForceCache } from '@/lib/requests'

export default async function Page() {
  return <p>force-cache：{await getForceCache()}</p>
}
