import { getMyAccount } from '@/lib/dal'
import Orders from './orders'

export default async function Page() {
  const account = await getMyAccount()
  return <Orders account={account} />
}
