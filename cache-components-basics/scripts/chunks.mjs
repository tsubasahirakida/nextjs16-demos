// 応答がいつ、どんな単位で届くかを表示する
// 使い方: npm run chunks -- /component
const path = process.argv[2] ?? '/component'
const base = process.env.BASE_URL ?? 'http://localhost:3000'

// HTML に現れたら表示する目印
const MARKS = [
  '<p>読み込み中…</p>',
  '保存した部分',
  '毎回の部分',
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
