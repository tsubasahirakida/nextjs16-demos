// 指定した利用者の cookie を付けてページを順に取り、<main> の文字を出す
// 使い方: npm run show -- /module alice bob
const [path = '/', ...users] = process.argv.slice(2)
const base = process.env.BASE_URL ?? 'http://localhost:3000'

for (const user of users) {
  const res = await fetch(new URL(path, base), {
    headers: { cookie: `user=${user}` },
  })
  const html = await res.text()
  const main = html.match(/<main>([\s\S]*?)<\/main>/)?.[1] ?? ''
  const text = main
    .replaceAll('<!-- -->', '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  console.log(`cookie user=${user} → ${res.status} ${text}`)
}
