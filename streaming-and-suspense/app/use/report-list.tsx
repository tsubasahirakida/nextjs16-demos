'use client'

import { use, useState } from 'react'

function ReportList({ rowsPromise }: { rowsPromise: Promise<string[]> }) {
  const rows = use(rowsPromise)
  const [reversed, setReversed] = useState(false)
  const shown = reversed ? [...rows].reverse() : rows

  return (
    <>
      <button onClick={() => setReversed(!reversed)}>並びを逆にする</button>
      <ul id="report">
        {shown.map((row) => (
          <li key={row}>{row}</li>
        ))}
      </ul>
    </>
  )
}

export default ReportList
