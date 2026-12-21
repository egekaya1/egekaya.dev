import Image from "next/image"
import { ThemeToggle } from "@/app/theme-toggle"
import profilePic from "@/public/hero-profile.webp"
import {
  education,
  experience,
  honours,
  skills,
  lastUpdated,
  news,
  profile,
  projects,
  publications,
  selfName,
  type Entry,
  type Publication,
} from "@/lib/data"

function Authors({ authors }: Readonly<{ authors: string[] }>) {
  return (
    <>
      {authors.map((name, i) => (
        <span key={name}>
          {i > 0 && (i === authors.length - 1 && name !== "et al." ? " and " : ", ")}
          {name === selfName ? <b>{name}</b> : name}
        </span>
      ))}
    </>
  )
}

function Paper({ pub }: Readonly<{ pub: Publication }>) {
  const primary = pub.links?.[0]?.href
  return (
    <li className="entry">
      <div className="title">{primary ? <a href={primary}>{pub.title}</a> : pub.title}</div>
      <div>
        <Authors authors={pub.authors} />
      </div>
      <div className="muted">
        <i>{pub.venue}</i>, {pub.year}
      </div>
      <p>{pub.summary}</p>
      {(pub.links || pub.bibtex) && (
        <div className="links">
          {pub.links?.map((l) => (
            <a key={l.href} href={l.href}>
              [{l.label}]
            </a>
          ))}
          {pub.bibtex && (
            <details>
              <summary>[BibTeX]</summary>
              <pre>{pub.bibtex}</pre>
            </details>
          )}
        </div>
      )}
    </li>
  )
}

function Row({ item }: Readonly<{ item: Entry }>) {
  return (
    <li className="entry">
      <div className="row">
        <span>
          <b>{item.title}</b>, {item.href ? <a href={item.href}>{item.org}</a> : item.org}
        </span>
        <span className="muted">{item.period}</span>
      </div>
      <p>{item.text}</p>
    </li>
  )
}

export default function Home() {
  return (
    <main>
      <ThemeToggle />
      <header className="header">
        <div>
          <h1>{profile.name}</h1>
          <p>
            I&apos;m a first-year M.Sc. student in Computer Science at the University of British Columbia, in the
            HCI-NLP Lab. I&apos;m also a research assistant in the{" "}
            <a href={experience[0].href}>Nunez Lab</a>, working on explanations for an LLM-based cancer-care
            navigation assistant.
          </p>
          <p>
            My research is mostly on interpretability and evaluation of language models: how their behaviour changes
            under things like quantization, fine-tuning or long conversations, and what changes internally when it
            does. Before UBC I did my B.Sc. in Computer Engineering at Politecnico di Torino, and I&apos;ve done a fair
            amount of systems work too (the Swift runtime, embedded C/C++).
          </p>
          <p className="links">
            <a href={`mailto:${profile.email}`}>Email</a>
            <a href={profile.links.cv}>CV</a>
            <a href={profile.links.scholar}>Scholar</a>
            <a href={profile.links.github}>GitHub</a>
            <a href={profile.links.linkedin}>LinkedIn</a>
          </p>
        </div>
        <div className="photo">
          <Image src={profilePic} alt="Photo of Ege Kaya" fill preload sizes="240px" />
        </div>
      </header>

      <h2>News</h2>
      <ul className="plain news">
        {news.map((item) => (
          <li key={item.text}>
            <span className="muted date">{item.date}</span>
            <span>
              {item.href ? <a href={item.href}>{item.text}</a> : item.text}
            </span>
          </li>
        ))}
      </ul>

      <h2>Papers</h2>
      <ul className="plain">
        {publications.map((pub) => (
          <Paper key={pub.title} pub={pub} />
        ))}
      </ul>

      <h2>Experience</h2>
      <ul className="plain">
        {experience.map((item) => (
          <Row key={item.org + item.period} item={item} />
        ))}
      </ul>

      <h2>Projects</h2>
      <ul className="plain">
        {projects.map((p) => (
          <li key={p.title} className="entry">
            <b>{p.title}</b>. {p.text}
            {p.href && (
              <>
                {" "}
                <a href={p.href}>[code]</a>
              </>
            )}
          </li>
        ))}
      </ul>

      <h2>Education</h2>
      <ul className="plain">
        {education.map((e) => (
          <li key={e.org} className="entry">
            <div className="row">
              <span>
                <b>{e.title}</b>, {e.org}
              </span>
              <span className="muted">{e.period}</span>
            </div>
            {e.note && <p>{e.note}</p>}
          </li>
        ))}
      </ul>
      <p>
        <b>Awards:</b> {honours.join("; ")}.
      </p>

      <p>
        <b>Skills:</b>{" "}
        {skills.map((g, i) => (
          <span key={g.label}>
            {i > 0 && "; "}
            {g.label}: {g.items}
          </span>
        ))}
        .
      </p>

      <h2>Other</h2>
      <p>
        I co-chair the Movement &amp; Wellness committee at Green College. I&apos;ve also worked as staff at Italian Tech
        Week and as a blood-donation volunteer with the Turkish Red Crescent. I speak Turkish, Italian and English, and I&apos;m slowly learning French.
        Outside of work I run, go to the gym, am learning guitar, and drink a lot of iced coffee.
      </p>

      <footer className="muted">Last updated {lastUpdated}.</footer>
    </main>
  )
}
