// 記事を返して、追加と slug の変更ができる、CMS の代わり
import { createServer } from 'node:http'

const articles = [
  { slug: 'hello', title: 'はじめての記事' },
  { slug: 'second', title: '2本目の記事' },
]

let count = 0

createServer((req, res) => {
  count += 1
  console.log(`[cms] #${count} ${req.method} ${req.url}`)

  function send(status, data) {
    res.writeHead(status, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify(data))
  }

  function readBody(callback) {
    let body = ''
    req.on('data', (chunk) => (body += chunk))
    req.on('end', () => {
      try {
        callback(JSON.parse(body))
      } catch {
        send(400, { message: 'JSON ではありません' })
      }
    })
  }

  // クエリを除いて、パスだけを見る
  const { pathname } = new URL(req.url, 'http://localhost')
  const [, resource, slug, action] = pathname.split('/')
  if (resource !== 'articles') {
    return send(404, { message: 'ありません' })
  }

  // POST /articles で記事を1件足す
  if (req.method === 'POST' && !slug) {
    return readBody((data) => {
      articles.push({ slug: data.slug, title: data.title })
      send(201, data)
    })
  }

  if (!slug) {
    return send(200, articles)
  }

  const article = articles.find((item) => item.slug === slug)
  if (!article) {
    return send(404, { message: 'ありません' })
  }

  // POST /articles/hello/rename で slug を変える
  if (req.method === 'POST' && action === 'rename') {
    return readBody((data) => {
      article.slug = data.slug
      send(200, article)
    })
  }
  return send(200, article)
}).listen(4000, () => {
  console.log('[cms] http://localhost:4000 で待ち受けます')
})
