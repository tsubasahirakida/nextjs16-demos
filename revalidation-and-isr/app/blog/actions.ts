'use server'

import { updateTag } from 'next/cache'

export async function refreshPosts() {
  // デモなので誰でも呼べる。実際のアプリでは、ここで利用者を確かめる（第11章）
  updateTag('posts')
}
