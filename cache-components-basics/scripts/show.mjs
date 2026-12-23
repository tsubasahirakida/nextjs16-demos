// 指定した利用者の cookie を付けて /user を取り、表示された行を出す
// 使い方: npm run show -- alice bob
const users = process.argv.slice(2)
const base = process.env.BASE_URL ?? 'http://localhost:3000'

for (const user of users) {
  const res = await fetch(new URL('/user', base), {
    headers: { cookie: `user=${user}` },
  })
  const html = await res.text()
  // ストリーミングで後から届く部分は <main> の外にあるので、HTML 全体から探す
  const line = html.match(/<p>([^<]* さんの表示 [^<]*)<\/p>/)?.[1] ?? '（なし）'
  console.log(`cookie user=${user} → ${res.status} ${line}`)
}
