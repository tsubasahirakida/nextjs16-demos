'use client'

import { useRef, useState } from 'react'
import type { Post } from '@/lib/posts'

function SearchBox() {
  const [results, setResults] = useState<Post[]>([])
  const [error, setError] = useState<string | null>(null)
  const controllerRef = useRef<AbortController | null>(null)

  async function search(q: string) {
    // 前の検索を取り消してから、次を送る
    controllerRef.current?.abort()
    const controller = new AbortController()
    controllerRef.current = controller
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`, {
        signal: controller.signal,
      })
      // fetch は 404 や 500 では失敗にならないので、自分で確かめる
      if (!res.ok) {
        throw new Error(`検索に失敗しました（${res.status}）`)
      }
      setResults(await res.json())
      setError(null)
    } catch (reason) {
      // 取り消した呼び出しは無視する
      if (controller.signal.aborted) {
        return
      }
      // ここで投げ直してもエラーバウンダリには届かないので、state で表示する
      console.error(reason)
      setResults([])
      setError('検索できませんでした')
    }
  }

  return (
    <div>
      <input
        type="search"
        placeholder="記事を検索"
        onChange={(e) => search(e.currentTarget.value)}
      />
      {error && <p>{error}</p>}
      <ul>
        {results.map((post) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </div>
  )
}

export default SearchBox
