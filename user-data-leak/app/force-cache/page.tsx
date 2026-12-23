import { fetchAccount } from '@/lib/api'
import { getCurrentUser } from '@/lib/dal'
import Orders from '../orders'

export default async function Page() {
  const user = await getCurrentUser()
  const account = user ? await fetchAccount(user, 'force-cache') : null
  return <Orders account={account} />
}
