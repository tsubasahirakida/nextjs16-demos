import type { NextApiRequest, NextApiResponse } from 'next'

// デモなので既定値を書いている。実際の値は .env.local に置き、コミットしない
const SECRET = process.env.REVALIDATE_SECRET ?? 'demo-secret'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (req.method !== 'POST') {
    res.status(405).json({ message: 'POST だけを受け付けます' })
    return
  }
  if (req.headers['x-revalidate-secret'] !== SECRET) {
    res.status(401).json({ message: '認証できません' })
    return
  }

  // 記事の一覧を作り直す
  await res.revalidate('/posts')
  res.status(200).json({ ok: true })
}
