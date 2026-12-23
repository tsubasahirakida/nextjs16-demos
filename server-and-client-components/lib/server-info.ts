import 'server-only'

export function getServerInfo() {
  return `Node.js ${process.version}`
}
