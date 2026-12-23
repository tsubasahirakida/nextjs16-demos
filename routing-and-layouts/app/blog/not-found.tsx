import Link from 'next/link'

export default function NotFound() {
  return (
    <div>
      <p>その記事はありません。</p>
      <Link href="/blog">記事の一覧に戻る</Link>
    </div>
  )
}
