// 外部の API（microCMS のようなサービス）の代わりをする小さなサーバ
import { createServer } from 'node:http'

const port = Number(process.env.API_PORT ?? 4000)
const apiKey = 'demo-secret-key'

const posts = [
  { id: '1', title: 'はじめての記事' },
  { id: '2', title: '2本目の記事' },
]

let count = 0

createServer((req, res) => {
  count += 1
  const origin = req.headers.origin ?? 'なし'
  const hasKey = req.headers['x-api-key'] !== undefined
  console.log(
    `[api] #${count} ${req.method} ${req.url} Origin=${origin} APIキー=${hasKey ? 'あり' : 'なし'}`,
  )

  function send(status, data) {
    res.writeHead(status, {
      'Content-Type': 'application/json; charset=utf-8',
      // ブラウザからの読み取りを許す（CORS）
      'Access-Control-Allow-Origin': '*',
    })
    res.end(JSON.stringify(data))
  }

  if (req.url === '/posts') {
    if (req.headers['x-api-key'] !== apiKey) {
      send(401, { message: 'API キーがありません' })
      return
    }
    send(200, posts)
    return
  }

  if (req.url === '/public/time') {
    send(200, { time: new Date().toISOString() })
    return
  }

  if (req.url === '/notices') {
    setTimeout(() => send(200, ['メンテナンスのお知らせ']), 1500)
    return
  }

  send(404, { message: 'ありません' })
}).listen(port, () => {
  console.log(`[api] http://localhost:${port} で待ち受けます`)
})
