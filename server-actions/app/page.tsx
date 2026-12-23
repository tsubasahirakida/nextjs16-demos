import Link from 'next/link'
import { listMemos } from '@/lib/memos'
import { getUser } from '@/lib/session'
import { deleteMemo, login, logout } from './actions'
import AddForm from './add-form'

export default async function Page() {
  const user = await getUser()

  return (
    <main>
      <h1>メモ帳</h1>
      <p>
        <Link href="/unsafe" prefetch={false}>
          確認を省いた版へ
        </Link>
      </p>
      <form action={user ? logout : login}>
        {user ? (
          <button type="submit">{user} でログアウト</button>
        ) : (
          <>
            <button type="submit" name="user" value="alice">
              alice でログイン
            </button>
            <button type="submit" name="user" value="bob">
              bob でログイン
            </button>
          </>
        )}
      </form>
      <ul>
        {listMemos().map((memo) => (
          <li key={memo.id}>
            #{memo.id} {memo.owner}：{memo.text}
            {memo.owner === user && (
              <form action={deleteMemo}>
                <input type="hidden" name="id" value={memo.id} />
                <button type="submit">削除</button>
              </form>
            )}
          </li>
        ))}
      </ul>
      {user && <AddForm />}
    </main>
  )
}
