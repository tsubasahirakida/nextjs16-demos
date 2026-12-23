import { getAccountFromMemory } from '@/lib/leak-memory'
import Orders from '../orders'

export default async function Page() {
  const account = await getAccountFromMemory()
  return <Orders account={account} />
}
