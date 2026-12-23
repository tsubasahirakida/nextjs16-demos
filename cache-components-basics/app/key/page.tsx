import { getTimeIn } from '@/lib/cached'

export default async function Page() {
  return (
    <main>
      <ul>
        <li>ja：{await getTimeIn('ja')}</li>
        <li>en：{await getTimeIn('en')}</li>
        <li>ja：{await getTimeIn('ja')}</li>
      </ul>
    </main>
  )
}
