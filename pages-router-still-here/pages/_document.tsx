import { Head, Html, Main, NextScript } from 'next/document'

// <html> と <body> を組み立てる。サーバでだけ描画される
export default function Document() {
  return (
    <Html lang="ja">
      <Head />
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
