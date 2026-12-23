// 記事を返して、タイトルの書き換えもできる、CMS の代わり
import { createServer } from 'node:http'

const posts = [
  { id: '1', title: 'はじめての記事' },
  { id: '2', title: 'Route Handlers <入門>' },
]

createServer((req, res) => {
  console.log(`[cms] ${req.method} ${req.url}`)

  function send(status, data) {
    res.writeHead(status, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify(data))
  }

  // クエリを除いて、パスだけを見る
  const { pathname } = new URL(req.url, 'http://localhost')
  const [, resource, id, action] = pathname.split('/')
  if (resource !== 'posts') {
    return send(404, { message: 'ありません' })
  }

  // POST /posts/1/edit でタイトルに「（改）」を足す
  if (req.method === 'POST' && action === 'edit') {
    const post = posts.find((item) => item.id === id)
    if (!post) {
      return send(404, { message: 'ありません' })
    }
    post.title += '（改）'
    return send(200, post)
  }

  return send(200, posts)
}).listen(4000, () => {
  console.log('[cms] http://localhost:4000 で待ち受けます')
})
