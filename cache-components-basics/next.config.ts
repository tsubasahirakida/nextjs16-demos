import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // AGENTS.md の書き込みと、アップグレードの案内を止める
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
}

export default nextConfig
