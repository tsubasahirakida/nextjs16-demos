'use client'

import { useState } from 'react'
import type { Account } from '@/lib/api'

function ProfileCard({ account }: { account: Account }) {
  const [open, setOpen] = useState(false)

  return (
    <div>
      <button onClick={() => setOpen(!open)}>{account.name} さん</button>
      {open && <p>注文は {account.orders.length} 件です</p>}
    </div>
  )
}

export default ProfileCard
