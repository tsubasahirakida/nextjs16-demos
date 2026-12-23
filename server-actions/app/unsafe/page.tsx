import { listMemos } from '@/lib/memos'
import { getUser } from '@/lib/session'
import { addMemoUnsafe, deleteMemoUnsafe } from './actions'

export default async function Page() {
  const user = await getUser()

  return (
    <main>
      <h1>メモ帳（確認を省いた版）</h1>
      <ul>
        {listMemos().map((memo) => (
          <li key={memo.id}>
            #{memo.id} {memo.owner}：{memo.text}
            {/* 画面では自分のメモにしかボタンを出していない */}
            {memo.owner === user && (
              <form action={deleteMemoUnsafe}>
                <input type="hidden" name="id" value={memo.id} />
                <button type="submit">削除</button>
              </form>
            )}
          </li>
        ))}
      </ul>
      {user && (
        <form action={addMemoUnsafe}>
          <input type="hidden" name="owner" value={user} />
          <input name="text" maxLength={100} required />
          <button type="submit">追加</button>
        </form>
      )}
    </main>
  )
}
