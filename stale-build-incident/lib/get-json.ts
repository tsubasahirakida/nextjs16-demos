// fetch を使わずに JSON を取る。Next.js のキャッシュを通らない
// https の API なら、node:https の get に替える
import { get } from 'node:http'

// fetch のメモ化がなくなるので、プロセス内で短い間だけ使い回す
const TTL = 60_000
const cache = new Map<string, { at: number; result: Promise<unknown> }>()

function request(url: string): Promise<unknown> {
  return new Promise((resolve, reject) => {
    get(url, (res) => {
      if (res.statusCode === 404) {
        res.resume()
        resolve(null)
        return
      }
      if (res.statusCode !== 200) {
        res.resume()
        reject(new Error(`${url} が ${res.statusCode} を返しました`))
        return
      }
      let body = ''
      res.setEncoding('utf8')
      res.on('data', (chunk) => (body += chunk))
      res.on('error', reject)
      res.on('end', () => {
        try {
          resolve(JSON.parse(body))
        } catch (error) {
          reject(error)
        }
      })
    }).on('error', reject)
  })
}

export function getJson<T>(url: string): Promise<T> {
  const hit = cache.get(url)
  if (hit && Date.now() - hit.at < TTL) {
    return hit.result as Promise<T>
  }

  const result = request(url)
  cache.set(url, { at: Date.now(), result })
  // 失敗した結果は残さない
  result.catch(() => cache.delete(url))
  return result as Promise<T>
}
