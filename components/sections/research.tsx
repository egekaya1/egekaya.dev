import { Badge, Section } from "@/components/section"
import { publications, selfName, type Publication } from "@/lib/data"

function Authors({ authors }: { authors: string[] }) {
  return (
    <p className="text-foreground/80">
      {authors.map((name, i) => (
        <span key={name}>
          {i > 0 && (i === authors.length - 1 && name !== "et al." ? " and " : ", ")}
          {name === selfName ? <strong className="font-semibold text-foreground">{name}</strong> : name}
        </span>
      ))}
    </p>
  )
}

function PublicationEntry({ pub }: { pub: Publication }) {
  const primary = pub.links?.[0]?.href
  return (
    <li className="space-y-2">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <Badge>{pub.status}</Badge>
        <span className="font-mono text-xs text-muted-foreground">{pub.year}</span>
      </div>
      <h3 className="text-xl font-medium text-foreground leading-snug">
        {primary ? (
          <a href={primary} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
            {pub.title}
          </a>
        ) : (
          pub.title
        )}
      </h3>
      <Authors authors={pub.authors} />
      <p className="font-display italic text-lg text-muted-foreground">
        {pub.venue}, {pub.year}
      </p>
      <p className="text-muted-foreground font-light leading-relaxed">{pub.summary}</p>
      {(pub.links || pub.bibtex) && (
        <div className="flex flex-wrap items-start gap-x-4 gap-y-2 pt-1">
          {pub.links?.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-sm text-primary hover:underline underline-offset-4"
            >
              {l.label} ↗
            </a>
          ))}
          {pub.bibtex && (
            <details className="group w-full sm:w-auto">
              <summary className="cursor-pointer list-none font-mono text-sm text-primary hover:underline underline-offset-4">
                BibTeX <span className="inline-block transition-transform group-open:rotate-90">›</span>
              </summary>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-border bg-secondary/40 p-4 font-mono text-xs leading-relaxed text-foreground/85 select-all">
                {pub.bibtex}
              </pre>
            </details>
          )}
        </div>
      )}
    </li>
  )
}

export function Research() {
  return (
    <Section id="research" title="Research">
      <p className="label-mono mb-6">Publications &amp; manuscripts</p>
      <ol className="space-y-10">
        {publications.map((pub) => (
          <PublicationEntry key={pub.title} pub={pub} />
        ))}
      </ol>
    </Section>
  )
}
