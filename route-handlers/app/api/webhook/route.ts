import { revalidateTag } from 'next/cache'
import { isValidSignature } from '@/lib/signature'

// デモなので既定値を書いている。実際の値は .env.local に置き、コミットしない
const SECRET = process.env.WEBHOOK_SECRET ?? 'demo-secret'

export async function POST(request: Request) {
  // 署名は、JSON に変換する前の本文の文字列で確かめる
  const body = await request.text()
  const signature = request.headers.get('x-signature') ?? ''
  if (!isValidSignature(body, signature, SECRET)) {
    return Response.json({ message: '署名が違います' }, { status: 401 })
  }

  let event: unknown
  try {
    event = JSON.parse(body)
  } catch {
    return Response.json({ message: 'JSON ではありません' }, { status: 400 })
  }

  const type =
    typeof event === 'object' && event !== null && 'type' in event
      ? event.type
      : undefined
  if (type !== 'post.updated') {
    // 知らない種類の通知は、受け取ったことだけ返す
    return new Response(null, { status: 204 })
  }

  revalidateTag('posts', { expire: 0 })
  return Response.json({ revalidated: true })
}
