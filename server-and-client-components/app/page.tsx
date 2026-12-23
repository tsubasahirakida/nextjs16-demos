import Link from 'next/link'
import Counter from './counter'
import ServerNote from './server-note'
import Toggle from './toggle'

export default function Page() {
  console.log('[Page] レンダリング')

  return (
    <main>
      <h1>どこで動くか</h1>
      <Counter initialCount={0} renderedOn={new Date()} />
      <Toggle>
        <ServerNote />
      </Toggle>
      <p>
        <Link href="/ids">useId の ID</Link> | <Link href="/mismatch">不一致を起こす</Link>
      </p>
    </main>
  )
}
