'use client'

import { use } from 'react'

function Notices({ notices }: { notices: Promise<string[]> }) {
  const items = use(notices)

  return <p>お知らせ：{items.join('、')}</p>
}

export default Notices
