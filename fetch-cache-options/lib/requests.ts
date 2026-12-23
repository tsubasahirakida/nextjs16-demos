import { getTime } from './get-time'

export function getDefault() {
  return getTime('default')
}

export function getForceCache() {
  return getTime('force-cache', { cache: 'force-cache' })
}

export function getRevalidate() {
  return getTime('revalidate', { next: { revalidate: 10 } })
}

export function getNoStore() {
  return getTime('no-store', { cache: 'no-store' })
}
