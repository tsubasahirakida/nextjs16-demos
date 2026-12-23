import { revalidatePath, revalidateTag } from 'next/cache'

// デモなので既定値を書いている。実際の値は .env.local に置き、コミットしない
const SECRET = process.env.REVALIDATE_SECRET ?? 'demo-secret'

type Body = {
  tag?: string
  path?: string
  expireNow?: boolean
}

export async function POST(request: Request) {
  if (request.headers.get('x-revalidate-secret') !== SECRET) {
    return Response.json({ message: '認証できません' }, { status: 401 })
  }

  const { tag, path, expireNow }: Body = await request.json()
  if (tag) {
    revalidateTag(tag, expireNow ? { expire: 0 } : 'max')
  }
  if (path) {
    revalidatePath(path)
  }

  return Response.json({ ok: true })
}
