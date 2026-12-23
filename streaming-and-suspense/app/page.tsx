import Link from 'next/link'

const pages = [
  '/blocking',
  '/loading-file',
  '/suspense',
  '/use',
  '/layout-wait',
  '/status-early/999',
  '/status-late/999',
]

export default function Page() {
  return (
    <ul>
      {pages.map((href) => (
        <li key={href}>
          <Link href={href}>{href}</Link>
        </li>
      ))}
    </ul>
  )
}
