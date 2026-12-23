import 'server-only'

const API_URL = process.env.API_URL ?? 'http://localhost:4141'
const API_KEY = process.env.API_KEY ?? 'demo-api-key'

export type Account = {
  name: string
  orders: string[]
  email: string
  internalNote: string
}

export async function fetchAccount(
  userId: string,
  cache: RequestCache,
): Promise<Account> {
  const res = await fetch(`${API_URL}/account`, {
    headers: {
      authorization: `Bearer ${API_KEY}`,
      'x-user-id': userId,
    },
    cache,
  })
  if (!res.ok) {
    throw new Error(`API が ${res.status} を返しました`)
  }
  return res.json()
}
