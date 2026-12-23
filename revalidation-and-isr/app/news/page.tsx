// ページは60秒、fetch は30秒。短いほうがページ全体の間隔になる
export const revalidate = 60

export default async function Page() {
  const res = await fetch('http://localhost:4000/posts?from=news', {
    next: { revalidate: 30 },
  })
  const posts: { id: string }[] = await res.json()

  return <p>記事は{posts.length}件です</p>
}
