export type Post = {
  slug: string
  title: string
  body: string
}

const posts: Post[] = [
  { slug: 'hello', title: 'はじめての記事', body: 'こんにちは。' },
  { slug: 'routing', title: 'ルーティングの記事', body: 'フォルダが URL になります。' },
]

export function getPosts(): Post[] {
  return posts
}

export async function getPost(slug: string): Promise<Post | undefined> {
  // loading.tsx の表示を確かめるために、わざと1秒待つ
  await new Promise((resolve) => setTimeout(resolve, 1000))

  if (slug === 'error') {
    throw new Error('記事の読み込みに失敗しました')
  }
  return posts.find((post) => post.slug === slug)
}
