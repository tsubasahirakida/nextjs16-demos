// 応答がいつ、どんな単位で届くかを表示する
// 使い方: npm run chunks -- /suspense
const path = process.argv[2] ?? '/suspense'
const base = process.env.BASE_URL ?? 'http://localhost:3000'

// HTML に現れたら表示する目印
const MARKS = [
  '<p>ページを読み込み中…</p>',
  '<p>利用者を読み込み中…</p>',
  '<p>集計を読み込み中…</p>',
  '<p>商品を読み込み中…</p>',
  '<p id="profile">',
  '<ul id="report">',
  '<meta name="robots" content="noindex"/>',
]

const start = Date.now()
const res = await fetch(new URL(path, base), {
  // 圧縮を切って、サーバが送った単位で受け取る
  headers: { 'accept-encoding': 'identity' },
})
const elapsed = () => `${((Date.now() - start) / 1000).toFixed(1)}秒`
console.log(`${elapsed()}  ステータス ${res.status}`)

const decoder = new TextDecoder()
for await (const chunk of res.body) {
  const text = decoder.decode(chunk, { stream: true })
  const found = MARKS.filter((mark) => text.includes(mark))
  console.log(`${elapsed()}  ${chunk.length}バイト ${found.join(' ')}`)
}
