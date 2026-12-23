import { getTime } from '@/lib/get-time'

export default async function Page() {
  return <p>default：{await getTime('default')}</p>
}
