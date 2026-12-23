export const posts = [
  { slug: 'hello', title: 'はじめての記事' },
  { slug: 'nextjs', title: 'Next.js の話' },
  { slug: 'router', title: 'あとから開く記事' },
]

export function findPost(slug: string) {
  return posts.find((post) => post.slug === slug)
}
