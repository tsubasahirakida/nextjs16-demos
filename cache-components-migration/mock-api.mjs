// 記事を返して、書き換えもできる、外部の CMS の代わり
import { createServer } from 'node:http'

const posts = [
  { id: '1', title: 'はじめての記事', version: 1 },
  { id: '2', title: '2本目の記事', version: 1 },
]

createServer((req, res) => {
  console.log(`[api] ${req.method} ${req.url}`)

  function send(status, data) {
    res.writeHead(status, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify(data))
  }

  // ?from=news のようなクエリを除いて、パスだけを見る
  const { pathname } = new URL(req.url, 'http://localhost')
  const [, resource, id, action] = pathname.split('/')
  if (resource !== 'posts') {
    return send(404, { message: 'ありません' })
  }

  // POST /posts で記事を1件足す
  if (req.method === 'POST' && !id) {
    const post = { id: String(posts.length + 1), title: '新しい記事', version: 1 }
    posts.push(post)
    return send(201, post)
  }

  if (!id) {
    return send(200, posts)
  }

  const post = posts.find((item) => item.id === id)
  if (!post) {
    return send(404, { message: 'ありません' })
  }

  // POST /posts/1/edit で版を1つ上げる
  if (req.method === 'POST' && action === 'edit') {
    post.version += 1
  }
  return send(200, post)
}).listen(4000, () => {
  console.log('[api] http://localhost:4000 で待ち受けます')
})
