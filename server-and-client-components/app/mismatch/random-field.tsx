'use client'

function RandomField() {
  // わざと失敗させる例。レンダリングのたびに値が変わる
  // eslint-disable-next-line react-hooks/purity
  const id = `field-${Math.random().toString(36).slice(2, 7)}`

  return (
    <p>
      <label htmlFor={id}>名前（Math.random：{id}）</label>
      <input id={id} />
    </p>
  )
}

export default RandomField
