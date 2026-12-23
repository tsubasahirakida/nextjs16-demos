// fetch には何も指定しない。保存するかどうかは、呼ぶ側の 'use cache' で決まる
export async function getTime(label: string) {
  const res = await fetch(`http://localhost:4000/time?label=${label}`)
  const data: { count: number; time: string } = await res.json()
  const time = new Date(data.time).toLocaleTimeString('ja-JP', {
    timeZone: 'Asia/Tokyo',
  })

  return `#${data.count} ${time}`
}
