import { getTime } from '@/lib/get-time'

// URL は同じで、ヘッダだけが違う2つの fetch
function getIn(lang: string) {
  return getTime('key', {
    cache: 'force-cache',
    headers: { 'X-Lang': lang },
  })
}

export default async function Page() {
  return (
    <ul>
      <li>ja：{await getIn('ja')}</li>
      <li>en：{await getIn('en')}</li>
    </ul>
  )
}
