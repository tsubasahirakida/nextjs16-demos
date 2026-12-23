import 'server-only'
import { connection } from 'next/server'

// データベースや外部の API の代わりに、指定した時間だけ待ってから値を返す
async function wait<T>(ms: number, value: T) {
  // ビルド時に実行せず、リクエストのたびに待つ
  await connection()
  await new Promise((resolve) => setTimeout(resolve, ms))
  return value
}

export function getProfile() {
  return wait(1000, 'alice')
}

export function getReport() {
  return wait(3000, ['1月：12件', '2月：18件'])
}
