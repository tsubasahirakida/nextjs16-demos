import PostList from '@/components/post-list'
import { getPosts, type Post } from '@/lib/posts'

export async function getStaticProps() {
  const posts = await getPosts()
  return { props: { posts }, revalidate: 60 }
}

export default function Page({ posts }: { posts: Post[] }) {
  return <PostList posts={posts} />
}
