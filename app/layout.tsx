import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import "./globals.css"

const description = "M.Sc. student in Computer Science at UBC, working on interpretability and evaluation of language models."

export const metadata: Metadata = {
  metadataBase: new URL("https://egekaya.dev"),
  title: "Ege Kaya",
  description,
  openGraph: { title: "Ege Kaya", description, url: "/", images: "/og.jpg" },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/icon.png", apple: "/apple-icon.png" },
}

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ege Kaya",
  url: "https://egekaya.dev",
  affiliation: { "@type": "CollegeOrUniversity", name: "University of British Columbia" },
  sameAs: ["https://scholar.google.ca/citations?user=6oLyRogAAAAJ", "https://github.com/egekaya1", "https://www.linkedin.com/in/ege-kaya/"],
}

// Restores the saved light/dark choice before first paint, and handles the toggle.
const themeScript = `var d=document.documentElement;try{d.dataset.theme=localStorage.theme||""}catch(e){}
document.addEventListener("click",function(e){if(!e.target.closest(".theme-toggle"))return;
var dark=d.dataset.theme?d.dataset.theme=="dark":matchMedia("(prefers-color-scheme: dark)").matches;
d.dataset.theme=dark?"light":"dark";try{localStorage.theme=d.dataset.theme}catch(e){}})`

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
