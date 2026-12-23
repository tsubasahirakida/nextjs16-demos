import { getDefault } from '@/lib/requests'

export default async function Page() {
  return <p>default：{await getDefault()}</p>
}
