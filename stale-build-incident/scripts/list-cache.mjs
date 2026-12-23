// .next/cache/fetch-cache に保存された fetch の結果を一覧にする
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const dir = '.next/cache/fetch-cache'
const names = existsSync(dir) ? readdirSync(dir).sort() : []
if (names.length === 0) {
  console.log(`${dir} にファイルはありません`)
}

for (const name of names) {
  const { data, revalidate } = JSON.parse(readFileSync(join(dir, name), 'utf8'))
  const { pathname } = new URL(data.url)
  const body = Buffer.from(data.body, 'base64').toString()
  console.log(`${name.slice(0, 8)}…  ${pathname}  revalidate=${revalidate}`)
  console.log(`  ${body}`)
}
