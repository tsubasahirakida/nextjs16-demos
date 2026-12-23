// サーバの fetch の結果と、作り置きの HTML を一覧にする
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'

function time(path) {
  return statSync(path).mtime.toLocaleTimeString('ja-JP')
}

// HTML の中の、最初の <p> の文字
function text(path) {
  const match = readFileSync(path, 'utf8').match(/<p>(.*?)<\/p>/)
  return match ? match[1].replaceAll('<!-- -->', '') : ''
}

function list(dir) {
  return existsSync(dir) ? readdirSync(dir, { recursive: true }).sort() : []
}

const fetchDir = '.next/cache/fetch-cache'
console.log(`## ${fetchDir}`)
for (const name of list(fetchDir)) {
  const path = join(fetchDir, name)
  const { data, revalidate } = JSON.parse(readFileSync(path, 'utf8'))
  const { search } = new URL(data.url)
  const body = Buffer.from(data.body, 'base64').toString()
  console.log(`${time(path)}  ${name.slice(0, 8)}…  ${search}`)
  console.log(`          revalidate=${revalidate}  ${body}`)
}

// app はビルドが書く。route-cache は next start が書く
for (const dir of ['.next/server/app', '.next/server/route-cache']) {
  console.log(`## ${dir}`)
  for (const name of list(dir)) {
    if (/(default|revalidate|dynamic)\.html$/.test(name)) {
      const path = join(dir, name)
      const shortName = name.replace(/[0-9a-f]{64}/, (hash) => {
        return `${hash.slice(0, 8)}…`
      })
      console.log(`${time(path)}  ${shortName}  ${text(path)}`)
    }
  }
}
