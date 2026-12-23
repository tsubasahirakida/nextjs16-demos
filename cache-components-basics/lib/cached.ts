import { cacheLife, cacheTag } from 'next/cache'
import { getTime } from './get-time'

export async function getCachedTime() {
  'use cache'
  cacheLife({ stale: 300, revalidate: 10, expire: 3600 })
  cacheTag('time')
  return getTime('use-cache')
}

export async function getSecondsTime() {
  'use cache'
  cacheLife('seconds')
  return getTime('seconds')
}

export async function getTimeIn(lang: string) {
  'use cache'
  cacheLife('hours')
  return getTime(`key-${lang}`)
}
