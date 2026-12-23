import { connection } from 'next/server'

export default async function Page() {
  // ここから先は、リクエストのたびに実行する
  await connection()

  return (
    <main>
      <p>APP_ENV：{process.env.APP_ENV ?? '未設定'}</p>
      <p>
        NEXT_PUBLIC_APP_ENV：{process.env.NEXT_PUBLIC_APP_ENV ?? '未設定'}
      </p>
    </main>
  )
}
