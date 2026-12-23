'use server'

// 比較用。確認を省いた、まねしてはいけない版
import { revalidatePath } from 'next/cache'
import { insertMemo, removeMemo } from '@/lib/memos'

export async function addMemoUnsafe(formData: FormData) {
  // 誰が呼んだかも、長さも確かめていない
  insertMemo(String(formData.get('owner')), String(formData.get('text')))
  revalidatePath('/unsafe')
}

export async function deleteMemoUnsafe(formData: FormData) {
  // id を受け取ったら、そのまま消す
  removeMemo(String(formData.get('id')))
  revalidatePath('/unsafe')
}
