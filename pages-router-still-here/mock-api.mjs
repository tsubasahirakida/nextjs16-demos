// 記事を返す CMS の代わりをする小さなサーバ
import { createServer } from 'node:http'

const port = Number(process.env.API_PORT ?? 4000)

const posts = [
  { id: '1', title: 'はじめての記事' },
  { id: '2', title: '2本目の記事' },
]

createServer((req, res) => {
  console.log(`[api] ${req.method} ${req.url}`)

  function send(status, data) {
    res.writeHead(status, {
      'Content-Type': 'application/json; charset=utf-8',
    })
    res.end(JSON.stringify(data))
  }

  // POST すると記事が1件増える
  if (req.method === 'POST' && req.url === '/posts') {
    const id = String(posts.length + 1)
    posts.push({ id, title: `${id}本目の記事` })
    send(201, posts.at(-1))
    return
  }

  if (req.url === '/posts') {
    send(200, posts)
    return
  }

  const post = posts.find((item) => req.url === `/posts/${item.id}`)
  if (post) {
    send(200, post)
    return
  }

  send(404, { message: 'ありません' })
}).listen(port, () => {
  console.log(`[api] http://localhost:${port} で待ち受けます`)
})
