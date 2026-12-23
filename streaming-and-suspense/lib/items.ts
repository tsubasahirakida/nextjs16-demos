import 'server-only'

const ITEMS = [{ id: '1', name: 'キーボード' }]

export async function findItem(id: string) {
  await new Promise((resolve) => setTimeout(resolve, 100))
  return ITEMS.find((item) => item.id === id)
}
