'use server'

import { cookies } from 'next/headers'

export async function login(formData: FormData) {
  const name = formData.get('user')
  if (name === 'alice' || name === 'bob') {
    const cookieStore = await cookies()
    cookieStore.set('user', name, { httpOnly: true, sameSite: 'lax' })
  }
}
