import Image from 'next/image'
import Link from 'next/link'
import photo from './photo.jpg'

export default function Page() {
  return (
    <>
      <h1>画像とフォント</h1>
      <Image
        src={photo}
        alt="グラデーションの見本画像"
        sizes="(max-width: 800px) 100vw, 800px"
        loading="eager"
      />
      <p>
        <Link href="/posts/hello">記事</Link> |{' '}
        <Link href="/env">環境変数</Link>
      </p>
    </>
  )
}
