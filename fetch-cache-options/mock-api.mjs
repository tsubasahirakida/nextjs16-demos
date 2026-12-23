// 時刻と、何回目の呼び出しかを返す、外部の API の代わり
import { createServer } from 'node:http'

let count = 0

createServer((req, res) => {
  count += 1
  const lang = req.headers['x-lang']
  console.log(
    `[api] #${count} ${req.method} ${req.url}${lang ? ` X-Lang=${lang}` : ''}`,
  )
  res.writeHead(200, { 'Content-Type': 'application/json' })
  res.end(JSON.stringify({ count, time: new Date().toISOString() }))
}).listen(4000, () => {
  console.log('[api] http://localhost:4000 で待ち受けます')
})
