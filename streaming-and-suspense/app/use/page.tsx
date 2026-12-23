import { Suspense } from 'react'
import { getReport } from '@/lib/slow'
import ReportList from './report-list'

export default function Page() {
  // await せずに、Promise のまま渡す
  const rowsPromise = getReport()

  return (
    <>
      <h1>Promise を use で読む</h1>
      <Suspense fallback={<p>集計を読み込み中…</p>}>
        <ReportList rowsPromise={rowsPromise} />
      </Suspense>
    </>
  )
}
