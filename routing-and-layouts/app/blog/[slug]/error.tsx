'use client'

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown
  retry: () => void
}) {
  // 投げられる値は Error とは限らないので、型を確かめてから読む
  const message = error instanceof Error ? error.message : String(error)
  const digest =
    error instanceof Error && 'digest' in error ? String(error.digest) : 'なし'

  return (
    <div>
      <p>エラーが起きました。</p>
      <p>error.message：{message}</p>
      <p>error.digest：{digest}</p>
      <button onClick={() => retry()}>もう一度試す</button>
    </div>
  )
}
