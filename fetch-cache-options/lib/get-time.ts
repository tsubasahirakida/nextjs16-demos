// label を URL に入れて、指定ごとに別のキャッシュになるようにする
export async function getTime(label: string, init?: RequestInit) {
  const res = await fetch(`http://localhost:4000/time?label=${label}`, init)
  const data: { count: number; time: string } = await res.json()
  const time = new Date(data.time).toLocaleTimeString('ja-JP', {
    timeZone: 'Asia/Tokyo',
  })

  return `#${data.count} ${time}`
}
