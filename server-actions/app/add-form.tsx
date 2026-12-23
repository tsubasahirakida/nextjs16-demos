'use client'

import { useActionState } from 'react'
import { useFormStatus } from 'react-dom'
import { addMemo, type AddState } from './actions'

const initialState: AddState = { error: null, text: '' }

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <button type="submit" disabled={pending}>
      {pending ? '追加中…' : '追加'}
    </button>
  )
}

function AddForm() {
  const [state, formAction] = useActionState(addMemo, initialState)

  return (
    <form action={formAction}>
      <input name="text" defaultValue={state.text} maxLength={100} required />
      <SubmitButton />
      {state.error && <p>{state.error}</p>}
    </form>
  )
}

export default AddForm
