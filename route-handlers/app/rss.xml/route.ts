import { getPosts } from '@/lib/posts'

// GET は既定ではリクエストのたびに実行される。これはビルド時に作り置く
export const dynamic = 'force-static'

// XML で意味を持つ文字を置き換える
function escapeXml(text: string) {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

export async function GET() {
  const posts = await getPosts()
  const items = posts
    .map(
      (post) =>
        `<item><title>${escapeXml(post.title)}</title><guid isPermaLink="false">${post.id}</guid></item>`,
    )
    .join('')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
<title>デモのブログ</title>
<link>http://localhost:3000/</link>
<description>Route Handlers のデモ</description>
${items}
</channel></rss>`

  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  })
}
