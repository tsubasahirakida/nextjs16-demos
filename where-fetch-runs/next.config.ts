import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // 開発中に、サーバの fetch をターミナルに出す
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
  // AGENTS.md の書き込みと、アップグレードの案内を止める
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
}

export default nextConfig
