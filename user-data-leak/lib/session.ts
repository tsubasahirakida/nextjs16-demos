// デモ用の仮のログイン。cookie の名前をそのまま信じるので、認証ではない。
// 実際のアプリでは、認証ライブラリで署名されたセッションを確かめる
import 'server-only'
import { cookies } from 'next/headers'

const USERS = ['alice', 'bob']

export async function getUser() {
  const cookieStore = await cookies()
  const name = cookieStore.get('user')?.value
  return name && USERS.includes(name) ? name : null
}
