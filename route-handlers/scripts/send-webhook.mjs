// CMS が送る webhook の代わり。本文に署名を付けて POST する
// --bad を付けると、署名を間違える
import { createHmac } from 'node:crypto'

const BASE = process.env.BASE_URL ?? 'http://localhost:3000'
const secret = process.argv.includes('--bad') ? 'wrong' : 'demo-secret'
const body = JSON.stringify({ type: 'post.updated' })
const signature = createHmac('sha256', secret).update(body).digest('hex')

const res = await fetch(`${BASE}/api/webhook`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', 'x-signature': signature },
  body,
})
console.log(res.status, await res.text())
