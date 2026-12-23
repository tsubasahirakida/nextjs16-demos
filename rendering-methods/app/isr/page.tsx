import TimeCard from '../time-card'

// 作ってから10秒たったら、次のアクセスをきっかけに作り直す
export const revalidate = 10

export default function Page() {
  return (
    <main>
      <h1>ISR</h1>
      <TimeCard route="isr" />
    </main>
  )
}
