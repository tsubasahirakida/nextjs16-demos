import type { AppProps } from 'next/app'
import '@/styles/globals.css'

// すべてのページがここを通る。App Router のルートレイアウトの役割の一部
export default function App({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />
}
