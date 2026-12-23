// 現在時刻を返すだけの、外部の API の代わり
import { createServer } from 'node:http'

createServer((req, res) => {
  console.log(`[api] ${req.method} ${req.url}`)
  res.writeHead(200, { 'Content-Type': 'application/json' })
  res.end(JSON.stringify({ time: new Date().toISOString() }))
}).listen(4000, () => {
  console.log('[api] http://localhost:4000 で待ち受けます')
})
