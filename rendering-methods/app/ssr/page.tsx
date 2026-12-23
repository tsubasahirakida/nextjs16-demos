import TimeCard from '../time-card'

// Pages Router の getServerSideProps にあたる。リクエストのたびに作る
export const dynamic = 'force-dynamic'

export default function Page() {
  return (
    <main>
      <h1>SSR</h1>
      <TimeCard route="ssr" />
    </main>
  )
}
