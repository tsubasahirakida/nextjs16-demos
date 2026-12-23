import { getProfile } from '@/lib/slow'

export default async function Layout({ children }: LayoutProps<'/layout-wait'>) {
  // レイアウトで待つと、同じ階層の loading.tsx は出ない
  const name = await getProfile()

  return (
    <>
      <p>利用者：{name}</p>
      {children}
    </>
  )
}
