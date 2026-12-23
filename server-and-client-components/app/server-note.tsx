import { getServerInfo } from '@/lib/server-info'

function ServerNote() {
  console.log('[ServerNote] レンダリング')

  return <p>このメモは Server Component：{getServerInfo()}</p>
}

export default ServerNote
