import { connection } from 'next/server'
import ClientLabel from './client-label'

export default async function Page() {
  // このページはリクエストのたびに作る
  await connection()

  return (
    <>
      <h1>環境変数</h1>
      <p id="server">Server Component の LABEL：{process.env.LABEL}</p>
      <p id="server-public">
        Server Component の NEXT_PUBLIC_LABEL：{process.env.NEXT_PUBLIC_LABEL}
      </p>
      <ClientLabel />
    </>
  )
}
