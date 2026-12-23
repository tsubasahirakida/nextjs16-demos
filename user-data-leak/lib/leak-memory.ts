// まねしてはいけない版：モジュールの変数に保存する
import 'server-only'
import { fetchAccount, type Account } from './api'
import { getUser } from './session'

let cached: Account | null = null

export async function getAccountFromMemory() {
  const user = await getUser()
  if (!user) {
    return null
  }
  if (!cached) {
    cached = await fetchAccount(user, 'no-store')
  }
  return cached
}
