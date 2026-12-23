'use client'

import { useState } from 'react'

function BrowserFetch({ apiUrl }: { apiUrl: string }) {
  const [result, setResult] = useState('まだ取得していません')

  async function fetchFromBrowser(path: string) {
    const res = await fetch(`${apiUrl}${path}`)
    setResult(`${res.status} ${await res.text()}`)
  }

  return (
    <div>
      <button onClick={() => fetchFromBrowser('/public/time')}>
        ブラウザから時刻を取る
      </button>
      <button onClick={() => fetchFromBrowser('/posts')}>
        ブラウザから記事を取る（キーなし）
      </button>
      <p>結果：{result}</p>
    </div>
  )
}

export default BrowserFetch
