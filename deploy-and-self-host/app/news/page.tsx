export default function Page() {
  const createdAt = new Date().toLocaleTimeString('ja-JP', {
    timeZone: 'Asia/Tokyo',
  })
  console.log(`[news] HTML を作りました：${createdAt}`)

  return <p>お知らせのページを作った時刻：{createdAt}</p>
}
