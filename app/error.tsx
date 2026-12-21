"use client"

import { useEffect } from "react"

export default function Error({
  error,
  reset,
}: Readonly<{
  error: Error & { digest?: string }
  reset: () => void
}>) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <main>
      <h1>Something went wrong</h1>
      <p>
        <button type="button" onClick={() => reset()}>
          Try again
        </button>
      </p>
    </main>
  )
}
