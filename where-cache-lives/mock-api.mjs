// 呼ばれた回数と時刻を返す、外部の API の代わり
import { createServer } from 'node:http'

let count = 0

createServer((req, res) => {
  count += 1
  console.log(`[api] #${count} ${req.method} ${req.url}`)
  res.writeHead(200, { 'Content-Type': 'application/json' })
  res.end(JSON.stringify({ count, time: new Date().toISOString() }))
}).listen(4000, () => {
  console.log('[api] http://localhost:4000 で待ち受けます')
})
