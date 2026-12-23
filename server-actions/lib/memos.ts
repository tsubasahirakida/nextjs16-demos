// データベースの代わり。サーバを止めると消える
import 'server-only'

export type Memo = {
  id: string
  owner: string
  text: string
}

let nextId = 3
let memos: Memo[] = [
  { id: '1', owner: 'alice', text: 'alice のメモ' },
  { id: '2', owner: 'bob', text: 'bob のメモ' },
]

export function listMemos() {
  return memos
}

export function findMemo(id: string) {
  return memos.find((memo) => memo.id === id)
}

export function insertMemo(owner: string, text: string) {
  memos = [...memos, { id: String(nextId++), owner, text }]
}

export function removeMemo(id: string) {
  memos = memos.filter((memo) => memo.id !== id)
}
