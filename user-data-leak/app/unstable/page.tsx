import { getAccountFromUnstableCache } from '@/lib/leak-unstable'
import Orders from '../orders'

export default async function Page() {
  const account = await getAccountFromUnstableCache()
  return <Orders account={account} />
}
