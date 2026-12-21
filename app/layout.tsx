import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { profile } from "@/lib/data"
import "./globals.css"

export const metadata: Metadata = {
  metadataBase: new URL("https://egekaya.dev"),
  title: "Ege Kaya",
  description: profile.description,
  openGraph: { title: "Ege Kaya", description: profile.description, url: "/", images: "/og.jpg" },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/icon.png", apple: "/apple-icon.png" },
}

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ege Kaya",
  url: "https://egekaya.dev",
  affiliation: { "@type": "CollegeOrUniversity", name: "University of British Columbia" },
  sameAs: Object.values(profile.links).filter((l) => l.startsWith("http")),
}

// Applies a saved light/dark choice before first paint.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </head>
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
