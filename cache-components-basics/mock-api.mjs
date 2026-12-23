// 時刻と、何回目の呼び出しかを返す、外部の API の代わり
import { createServer } from 'node:http'

let count = 0

createServer((req, res) => {
  count += 1
  const number = count
  console.log(`[api] #${number} ${req.method} ${req.url}`)

  // ?label=uncached だけは、遅い API のつもりで2秒待たせる
  const { searchParams } = new URL(req.url, 'http://localhost')
  const delay = searchParams.get('label') === 'uncached' ? 2000 : 0

  setTimeout(() => {
    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({ count: number, time: new Date().toISOString() }))
  }, delay)
}).listen(4000, () => {
  console.log('[api] http://localhost:4000 で待ち受けます')
})
