import { getProfile, getReport } from '@/lib/slow'

export async function Profile() {
  const name = await getProfile()
  return <p id="profile">利用者：{name}</p>
}

export async function Report() {
  const rows = await getReport()
  return (
    <ul id="report">
      {rows.map((row) => (
        <li key={row}>{row}</li>
      ))}
    </ul>
  )
}
