import { revalidatePath } from 'next/cache'

// デモなので既定値を書いている。実際の値は .env.local に置き、コミットしない
const SECRET = process.env.REVALIDATE_SECRET ?? 'demo-secret'

export async function POST(request: Request) {
  if (request.headers.get('x-revalidate-secret') !== SECRET) {
    return Response.json({ message: '認証できません' }, { status: 401 })
  }

  revalidatePath('/news')
  return Response.json({ ok: true })
}
