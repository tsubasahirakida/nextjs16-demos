import type { MetadataRoute } from 'next'
import { POSTS } from '@/lib/posts'

export default function sitemap(): MetadataRoute.Sitemap {
  return POSTS.map((post) => ({
    url: `https://example.com/posts/${post.slug}`,
    lastModified: post.updatedAt,
  }))
}
