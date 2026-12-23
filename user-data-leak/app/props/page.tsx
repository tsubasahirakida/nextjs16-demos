// まねしてはいけない版：API の応答を丸ごと Client Component に渡す
import { fetchAccount } from '@/lib/api'
import { getCurrentUser } from '@/lib/dal'
import ProfileCard from './profile-card'

export default async function Page() {
  const user = await getCurrentUser()
  if (!user) {
    return <p>ログインしてください</p>
  }
  const account = await fetchAccount(user, 'no-store')
  return <ProfileCard account={account} />
}
