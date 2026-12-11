import type { Metadata } from "next";
import { Geist, Geist_Mono, Cormorant } from "next/font/google";
import "./globals.css";
import { publications } from "@/lib/data";
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { ThemeProvider } from "next-themes"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cormorant = Cormorant({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const title = "Ege Kaya"
const description =
  "M.Sc. Computer Science student at UBC working on NLP interpretability, AI safety, explainable and human-centred AI, and low-level systems engineering."

export const metadata: Metadata = {
  metadataBase: new URL("https://egekaya.dev"),
  title,
  description,
  keywords: [
    "Ege Kaya",
    "Ege Kaya UBC",
    "University of British Columbia",
    "UBC HCI-NLP Lab",
    "NLP interpretability",
    "AI safety",
    "LLM evaluation",
    "Explainable AI",
    "Human-AI interaction",
    "Quantization",
    "Swift Concurrency",
    "Google Summer of Code",
    "Politecnico di Torino",
  ],
  authors: [{ name: "Ege Kaya", url: "https://egekaya.dev" }],
  creator: "Ege Kaya",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: "https://egekaya.dev",
    title,
    description,
    siteName: "Ege Kaya",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Ege Kaya, M.Sc. Computer Science at UBC",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/opengraph-image"],
  },
  icons: {
    icon: [{ url: "/icon.png", type: "image/png", sizes: "96x96" }],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const person = {
    '@type': 'Person',
    '@id': 'https://egekaya.dev/#person',
    name: 'Ege Kaya',
    url: 'https://egekaya.dev',
    image: 'https://egekaya.dev/hero-profile.webp',
    jobTitle: 'M.Sc. Student, Computer Science',
    affiliation: {
      '@type': 'CollegeOrUniversity',
      name: 'University of British Columbia',
      url: 'https://www.ubc.ca',
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Politecnico di Torino',
      url: 'https://www.polito.it',
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Vancouver',
      addressRegion: 'BC',
      addressCountry: 'CA',
    },
    sameAs: [
      'https://scholar.google.ca/citations?user=6oLyRogAAAAJ',
      'https://www.linkedin.com/in/ege-kaya/',
      'https://github.com/egekaya1',
    ],
    knowsAbout: [
      'Natural Language Processing',
      'Interpretability',
      'AI Safety',
      'Evaluation of Language Models',
      'Explainable AI',
      'Human-Computer Interaction',
      'Systems Programming',
    ],
  }

  // Only papers with a public link are described as articles.
  const articles = publications
    .filter((p) => p.links?.length)
    .map((p) => ({
      '@type': 'ScholarlyArticle',
      headline: p.title,
      name: p.title,
      author: p.authors.filter((a) => a !== 'et al.').map((a) =>
        a === person.name ? { '@id': person['@id'] } : { '@type': 'Person', name: a }
      ),
      datePublished: p.year,
      url: p.links![0].href,
      sameAs: p.links!.map((l) => l.href),
    }))

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [person, ...articles],
  }


  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${cormorant.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
        >
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md focus:shadow-lg"
          >
            Skip to main content
          </a>
          <Analytics />
          <SpeedInsights />
          <div className="noise-overlay" />
          <Navbar />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
