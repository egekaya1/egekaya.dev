import Link from "next/link"

export default function NotFound() {
  return (
    <main>
      <h1>404</h1>
      <p>This page doesn&apos;t exist.</p>
      <p>
        <Link href="/">Back to the homepage</Link>
      </p>
    </main>
  )
}
