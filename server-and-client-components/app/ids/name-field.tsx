'use client'

import { useId } from 'react'

function NameField() {
  const id = useId()

  return (
    <p>
      <label htmlFor={id}>名前（useId：{id}）</label>
      <input id={id} />
    </p>
  )
}

export default NameField
