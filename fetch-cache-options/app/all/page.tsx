import { connection } from 'next/server'
import {
  getDefault,
  getForceCache,
  getNoStore,
  getRevalidate,
} from '@/lib/requests'

export default async function Page() {
  // このページはリクエストのたびにレンダリングする
  await connection()

  const results = {
    default: await getDefault(),
    'force-cache': await getForceCache(),
    revalidate: await getRevalidate(),
    'no-store': await getNoStore(),
  }

  return (
    <ul>
      {Object.entries(results).map(([label, value]) => (
        <li key={label}>
          {label}：{value}
        </li>
      ))}
    </ul>
  )
}
