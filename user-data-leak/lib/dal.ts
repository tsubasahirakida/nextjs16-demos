// データアクセス層：利用者の確認と、画面に出す値の絞り込みをここで行う
import 'server-only'
import { cache } from 'react'
import { fetchAccount } from './api'
import { getUser } from './session'

export const getCurrentUser = cache(async () => {
  const user = await getUser()
  console.log(`[dal] セッションを確かめた: ${user}`)
  return user
})

export async function getMyAccount() {
  const user = await getCurrentUser()
  if (!user) {
    return null
  }
  const account = await fetchAccount(user, 'no-store')
  // 画面で使う値だけを返す
  return { name: account.name, orders: account.orders }
}
