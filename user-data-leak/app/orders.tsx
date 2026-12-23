type Props = {
  account: { name: string; orders: string[] } | null
}

function Orders({ account }: Props) {
  if (!account) {
    return <p>ログインしてください</p>
  }
  return (
    <>
      <h1>{account.name} さんの注文</h1>
      <ul>
        {account.orders.map((order) => (
          <li key={order}>{order}</li>
        ))}
      </ul>
    </>
  )
}

export default Orders
