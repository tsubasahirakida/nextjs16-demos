// 会員の情報を返す疑似 API。API キーは全員で共通で、利用者は x-user-id で指定する
import { createServer } from 'node:http'

const PORT = Number(process.env.API_PORT ?? 4141)

const ACCOUNTS = {
  alice: {
    name: 'alice',
    orders: ['ノートPC'],
    email: 'alice@example.com',
    internalNote: '返金の問い合わせが2回',
  },
  bob: {
    name: 'bob',
    orders: ['マウス'],
    email: 'bob@example.com',
    internalNote: '特になし',
  },
}

createServer((req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost')
  const userId = String(req.headers['x-user-id'])
  console.log(`[api] ${req.method} ${pathname} x-user-id=${userId}`)

  if (req.headers.authorization !== 'Bearer demo-api-key') {
    res.writeHead(401).end()
    return
  }
  if (pathname !== '/account' || !Object.hasOwn(ACCOUNTS, userId)) {
    res.writeHead(404).end()
    return
  }
  res.writeHead(200, { 'content-type': 'application/json' })
  res.end(JSON.stringify(ACCOUNTS[userId]))
}).listen(PORT, () => {
  console.log(`[api] http://localhost:${PORT}`)
})
