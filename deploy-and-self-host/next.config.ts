import type { NextConfig } from 'next'

// NEXT_OUTPUT で、出力の形を切り替える（standalone、export、指定なし）
const output = process.env.NEXT_OUTPUT
const isExport = output === 'export'

const nextConfig: NextConfig = {
  output: output === 'standalone' || isExport ? output : undefined,
  // 1つのデモで出し分けるための工夫。サーバが要るファイルは page.dynamic.tsx や
  // route.dynamic.ts という名前にして、静的エクスポートでは対象から外す
  pageExtensions: isExport
    ? ['tsx', 'ts']
    : ['dynamic.tsx', 'dynamic.ts', 'tsx', 'ts'],
  // AGENTS.md の書き込みと、アップグレードの案内を止める
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
}

export default nextConfig
