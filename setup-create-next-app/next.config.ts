import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // next dev が AGENTS.md を書き足さないようにする
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
}

export default nextConfig
