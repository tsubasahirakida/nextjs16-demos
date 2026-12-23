// 指定なし：リクエストのたびに実行される
export function GET() {
  return Response.json({ time: new Date().toISOString() })
}
