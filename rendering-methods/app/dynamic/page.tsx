import TimeCard from '../time-card'

export default async function Page({ searchParams }: PageProps<'/dynamic'>) {
  const { name } = await searchParams
  // ?name=a&name=b のように重ねると配列になるので、文字列のときだけ使う
  const visitor = typeof name === 'string' ? name : 'ゲスト'

  return (
    <main>
      <h1>ダイナミックレンダリング</h1>
      <p>こんにちは、{visitor} さん</p>
      <TimeCard route="dynamic" />
    </main>
  )
}
