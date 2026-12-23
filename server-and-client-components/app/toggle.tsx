'use client'

import { useState } from 'react'

function Toggle({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(true)

  return (
    <div>
      <button onClick={() => setOpen(!open)}>{open ? '隠す' : '表示する'}</button>
      {open && children}
    </div>
  )
}

export default Toggle
