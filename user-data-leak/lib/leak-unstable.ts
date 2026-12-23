// まねしてはいけない版：利用者がキーに入らない unstable_cache
import 'server-only'
import { unstable_cache } from 'next/cache'
import { fetchAccount } from './api'
import { getUser } from './session'

export async function getAccountFromUnstableCache() {
  const user = await getUser()
  if (!user) {
    return null
  }
  const load = unstable_cache(
    () => fetchAccount(user, 'no-store'),
    ['account'],
  )
  return load()
}
