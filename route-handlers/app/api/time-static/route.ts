// force-static：ビルド時に1回実行して、結果を配る
export const dynamic = 'force-static'

export function GET() {
  return Response.json({ time: new Date().toISOString() })
}
