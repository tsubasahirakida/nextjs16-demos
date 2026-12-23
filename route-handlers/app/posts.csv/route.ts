import { getPosts } from '@/lib/posts'

// 1つのセルを " で囲み、中の " は2つにする
function cell(text: string) {
  // = などで始まる値は、表計算ソフトが数式と解釈するので ' を足す
  const safe = /^[=+\-@\t\r]/.test(text) ? `'${text}` : text
  return `"${safe.replaceAll('"', '""')}"`
}

export async function GET() {
  const posts = await getPosts()
  const rows = posts.map((post) => `${cell(post.id)},${cell(post.title)}`)

  return new Response(['id,title', ...rows].join('\r\n'), {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      // attachment を付けると、表示せずに保存させる
      'Content-Disposition': 'attachment; filename="posts.csv"',
    },
  })
}
