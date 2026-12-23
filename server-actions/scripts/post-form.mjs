// 画面の操作を通さずに、フォームの送信先へ直接 POST する
// 使い方：npm run post -- <パス> <cookie の利用者> <name=値>...
// 利用者を none にすると、cookie を付けずに POST する
const BASE = process.env.BASE_URL ?? 'http://localhost:3000'
const [path, user, ...pairs] = process.argv.slice(2)
const fields = pairs.map((pair) => pair.split(/=(.*)/s).slice(0, 2))

function decode(text) {
  return text.replaceAll('&quot;', '"').replaceAll('&amp;', '&')
}

function attr(tag, name) {
  const match = tag.match(new RegExp(`${name}="([^"]*)"`))
  return match ? decode(match[1]) : undefined
}

// 画面の HTML は bob として取る。ログインした人なら誰でも取れる
const html = await (
  await fetch(BASE + path, { headers: { cookie: 'user=bob' } })
).text()

// 指定した入力欄があるフォームを探し、隠し項目ごと取り出す
const forms = html.match(/<form[\s\S]*?<\/form>/g) ?? []
const form = forms.find((item) => item.includes(`name="${fields[0][0]}"`))
if (!form) {
  console.log('フォームが見つかりません')
  process.exit(1)
}

const body = new FormData()
for (const tag of form.match(/<input[^>]*>/g)) {
  if (attr(tag, 'name')) {
    body.set(attr(tag, 'name'), attr(tag, 'value') ?? '')
  }
}
for (const [name, value] of fields) {
  body.set(name, value)
}

const headers = user === 'none' ? {} : { cookie: `user=${user}` }
// ORIGIN を指定すると、別のサイトから送られた形にできる
if (process.env.ORIGIN) {
  headers.origin = process.env.ORIGIN
}

const res = await fetch(BASE + path, { method: 'POST', headers, body })
const page = (await res.text()).replaceAll('<!-- -->', '')
console.log(`POST ${path} → ${res.status}`)
for (const item of page.match(/<li>#\d+[^<]*/g) ?? []) {
  console.log(' ', item.slice('<li>'.length, 60))
}
const error = page.match(/<p>([^<]*(ログイン|文字)[^<]*)<\/p>/)
if (error) {
  console.log('画面のエラー：', error[1])
}
