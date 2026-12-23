// webhook の本文が、合言葉を知っている相手から届いたかを確かめる
import { createHmac, timingSafeEqual } from 'node:crypto'

export function sign(body: string, secret: string) {
  return createHmac('sha256', secret).update(body).digest('hex')
}

export function isValidSignature(
  body: string,
  signature: string,
  secret: string,
) {
  const expected = Buffer.from(sign(body, secret))
  const received = Buffer.from(signature)
  // 長さが違うと timingSafeEqual は例外を投げる
  return (
    expected.length === received.length && timingSafeEqual(expected, received)
  )
}
