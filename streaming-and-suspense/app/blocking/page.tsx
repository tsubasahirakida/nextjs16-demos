import { getProfile, getReport } from '@/lib/slow'

export default async function Page() {
  const [name, rows] = await Promise.all([getProfile(), getReport()])

  return (
    <>
      <h1>全部そろうまで待つ</h1>
      <p id="profile">利用者：{name}</p>
      <ul id="report">
        {rows.map((row) => (
          <li key={row}>{row}</li>
        ))}
      </ul>
    </>
  )
}
