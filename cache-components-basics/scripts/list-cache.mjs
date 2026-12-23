// .next/cache/fetch-cache に保存された fetch の結果を一覧にする
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const dir = '.next/cache/fetch-cache'
const lines = (existsSync(dir) ? readdirSync(dir) : []).map((name) => {
  const { data, revalidate } = JSON.parse(readFileSync(join(dir, name), 'utf8'))
  const label = new URL(data.url).searchParams.get('label')
  const body = Buffer.from(data.body, 'base64').toString()
  return `${label.padEnd(10)} revalidate=${revalidate}  ${body}`
})
console.log(lines.sort().join('\n') || '（保存なし）')
