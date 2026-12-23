export default function Layout({ children }: LayoutProps<'/blog'>) {
  return (
    <section>
      <h2>ブログの共通レイアウト</h2>
      {children}
    </section>
  )
}
