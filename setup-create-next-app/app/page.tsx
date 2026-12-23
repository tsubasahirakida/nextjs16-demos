import { version } from 'react'

export default function Page() {
  const renderedAt = new Date().toLocaleTimeString('ja-JP', { timeZone: 'Asia/Tokyo' })
  console.log(`[Page] レンダリングしました：${renderedAt}`)

  return (
    <main>
      <h1>dev と start を比べる</h1>
      <p>この画面をレンダリングした時刻：{renderedAt}</p>
      <p>NODE_ENV：{process.env.NODE_ENV}</p>
      <p>React のバージョン：{version}</p>
    </main>
  )
}
