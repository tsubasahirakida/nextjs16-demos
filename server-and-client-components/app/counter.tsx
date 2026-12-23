'use client'

import { useEffect, useState } from 'react'

type Props = {
  initialCount: number
  renderedOn: Date
}

function Counter({ initialCount, renderedOn }: Props) {
  const [count, setCount] = useState(initialCount)
  const where = typeof window === 'undefined' ? 'サーバ' : 'ブラウザ'
  console.log(`[Counter] レンダリング（${where}）count = ${count}`)

  useEffect(() => {
    console.log('[Counter] Effect が実行されました')
  }, [])

  return (
    <div>
      <p>受け取った Date の年：{renderedOn.getFullYear()}</p>
      <button onClick={() => setCount(count + 1)}>カウント：{count}</button>
    </div>
  )
}

export default Counter
