export function generateStaticParams() {
  return [{ id: '1' }, { id: '2' }]
}

export default async function Page({ params }: PageProps<'/blog/[id]'>) {
  const { id } = await params
  return <h1>記事{id}</h1>
}
