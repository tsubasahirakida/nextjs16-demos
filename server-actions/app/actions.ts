'use server'

import { revalidatePath } from 'next/cache'
import { cookies } from 'next/headers'
import { findMemo, insertMemo, removeMemo } from '@/lib/memos'
import { getUser } from '@/lib/session'

export async function login(formData: FormData) {
  const name = formData.get('user')
  if (name === 'alice' || name === 'bob') {
    const cookieStore = await cookies()
    cookieStore.set('user', name, { httpOnly: true, sameSite: 'lax' })
  }
}

export async function logout() {
  const cookieStore = await cookies()
  cookieStore.delete('user')
}

export type AddState = {
  error: string | null
  text: string
}

export async function addMemo(
  prevState: AddState,
  formData: FormData,
): Promise<AddState> {
  // 1. 誰が呼んだかを、アクションの中で確かめる
  const user = await getUser()
  if (!user) {
    return { error: 'ログインしてください', text: '' }
  }

  // 2. 入力を確かめる。FormData の値は文字列とは限らない
  const value = formData.get('text')
  const text = typeof value === 'string' ? value.trim() : ''
  if (text === '' || text.length > 100) {
    return { error: '1〜100文字で入力してください', text }
  }

  insertMemo(user, text)
  revalidatePath('/')
  return { error: null, text: '' }
}

export async function deleteMemo(formData: FormData) {
  const user = await getUser()
  if (!user) {
    throw new Error('ログインしてください')
  }

  // 3. そのメモを消してよい人かを確かめる
  const id = String(formData.get('id'))
  const memo = findMemo(id)
  if (!memo || memo.owner !== user) {
    throw new Error('このメモは削除できません')
  }

  removeMemo(id)
  revalidatePath('/')
}
