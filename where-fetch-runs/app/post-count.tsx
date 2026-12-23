import { getPosts } from '@/lib/api'

async function PostCount() {
  const posts = await getPosts()

  return <p>記事の数：{posts.length}</p>
}

export default PostCount
