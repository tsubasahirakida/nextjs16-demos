'use client'

function ClientLabel() {
  return (
    <p id="client">
      Client Component の NEXT_PUBLIC_LABEL：{process.env.NEXT_PUBLIC_LABEL}
    </p>
  )
}

export default ClientLabel
