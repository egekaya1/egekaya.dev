import Image from "next/image"
import photo from "@/public/hero-profile.webp"

const news = [
  ["Nov 2026", "Preprint on 4-bit quantization and refusal behaviour is on arXiv.", "https://arxiv.org/abs/2611.22186"],
  ["Nov 2026", "Ran an explainable-AI workshop at the BC Cancer Summit (about 100 attendees)."],
  ["Sep 2026", "Started my M.Sc. at UBC."],
  ["Sep 2026", "Finished my B.Sc. at Politecnico di Torino and wrapped up Google Summer of Code."],
]

const papers = [
  {
    title: "Is 4-Bit Quantization More Than Noise to a Chat Model's Safety Behaviour? Attributing Behavioural Shifts with Matched Perturbations",
    authors: <b>Ege Kaya</b>,
    venue: "arXiv preprint arXiv:2611.22186",
    year: 2026,
    summary: "4-bit quantization shifts refusal behaviour in small chat models, in opposite directions for Qwen2.5 and Llama-3.2. Matched-perturbation controls show the shift comes from the specific rounding error, not its size, and perplexity doesn't catch it.",
    links: { arXiv: "https://arxiv.org/abs/2611.22186", PDF: "https://arxiv.org/pdf/2611.22186", Code: "https://github.com/egekaya1/qrefusal" },
    bibtex: `@misc{kaya2026quantization,
  title         = {Is 4-Bit Quantization More Than Noise to a Chat Model's Safety Behaviour? Attributing Behavioural Shifts with Matched Perturbations},
  author        = {Kaya, Ege},
  year          = {2026},
  eprint        = {2611.22186},
  archivePrefix = {arXiv},
  url           = {https://arxiv.org/abs/2611.22186}
}`,
  },
  {
    title: "What Do People Want Explained by an AI Cancer Care Navigator? Results of the Explainable AI Workshop, BC Cancer Summit 2026",
    authors: <><b>Ege Kaya</b>, Cristina Conati, John-Jose Nunez, et al.</>,
    venue: "In preparation",
    year: 2026,
    summary: "Workshop results on which explanation types and formats (text, visual, conversational) participants wanted from a cancer-care navigation assistant, and when it should point to supportive resources instead of answering directly.",
  },
  {
    title: "AI-Supported Collaboration in Team-Based Primary Healthcare: A Rapid Scoping Review",
    authors: <>Samir Damji, <b>Ege Kaya</b>, Cristina Conati, et al.</>,
    venue: "In preparation",
    year: 2027,
    summary: "Scoping review of how AI is used to support collaboration between providers in team-based primary care, and the technical, social and ethical issues in integrating it. I'm helping with data extraction; writing starts next term.",
    links: { Protocol: "https://osf.io/te2pg" },
  },
  {
    title: "Benign Context Erodes Prompt-Level Secrecy",
    authors: <><b>Ege Kaya</b> and Finn Vamosi</>,
    venue: "Manuscript",
    year: 2026,
    summary: "Ordinary, non-adversarial conversation is enough to get a model to reveal information its prompt tells it to withhold. We use hidden-state probing and activation patching to look at what changes internally.",
  },
  {
    title: "An Empirical Analysis of Finetuned Teachers in Subliminal Learning",
    authors: <><b>Ege Kaya</b>, Erell Boutin, Zung Nguyen and Finn Vamosi</>,
    venue: "Manuscript",
    year: 2026,
    summary: "Looks at when traits of a fine-tuned teacher model show up in a student, and how that relates to the teacher's weight updates and LoRA configuration.",
  },
]

const experience = [
  {
    title: "Graduate Research Assistant",
    org: <a href="https://nunez-comp-mental-health-cancer-care.github.io/">Nunez Lab, UBC</a>,
    period: "Sep 2026 – present",
    text: "With Dr. John-Jose Nunez and Dr. Cristina Conati, working on explanations for an LLM/RAG-based assistant that helps people find oncology and supportive-care information. I designed and led a two-hour workshop at the BC Cancer Summit where attendees used the chatbot and gave feedback.",
  },
  {
    title: "Google Summer of Code",
    org: <a href="https://github.com/swiftlang/swift/pull/90547">Swift (Concurrency runtime)</a>,
    period: "May – Sep 2026",
    text: "Mentored by Alastair Houghton and Mike Ash at Apple. Added a sharded global task registry to the Swift Concurrency runtime so debuggers and crash reporters can find suspended async tasks; it's merged upstream. Mostly concurrent C++; also extended the LLDB Python tooling to list live tasks. Overhead on the Swift benchmark suite stayed under 5%.",
  },
  {
    title: "Undergraduate Research Assistant",
    org: "Politecnico di Torino",
    period: "Feb – Jul 2026",
    text: "Built models predicting student academic trajectories from institutional data, plus the data processing and evaluation pipelines around them.",
  },
  {
    title: "Software Engineering Intern",
    org: "Parma Calcio 1913",
    period: "Sep 2025 – Feb 2026",
    text: "React/TypeScript tools for the club's medical and operations staff, and S3/CDN asset delivery.",
  },
  {
    title: "Embedded Software",
    org: "PoliTO Rocket Team",
    period: "Feb 2025 – Feb 2026",
    text: "STM32 flight software in C/C++ (drivers, watchdogs, fault handling), and some internal tools for the team.",
  },
]

const education: typeof experience = [
  {
    title: "M.Sc. Computer Science (thesis)",
    org: "University of British Columbia",
    period: "2026 – 2028 (expected)",
    text: "Coursework: Analysis of NLP Models, Open Questions in NLP, Machine Learning Theory, AI Evaluation, Reinforcement Learning, Human-Computer Interaction.",
  },
  {
    title: "B.Sc. Computer Engineering",
    org: "Politecnico di Torino",
    period: "2023 – 2026",
    text: "Final mark 101/110 (91.8%). EDISU scholarship.",
  },
]

const projects = [
  ["Virtual staining: a literature review", "CPSC 540 project with Amin Abdolkhani and Gavin MacAulay on predicting multiplex protein images from H&E slides. Our main point is that better paired training data explains more of the recent progress than better models, and that reported metrics aren't comparable across papers."],
  ["Gravitational lens detection", "ResNet-18 classifiers for strong-lens detection under 100:1 class imbalance, for ML4SCI/DeepLense. 0.988 AUC on detection, 0.992 on substructure classification."],
  ["GitSimulator", "Simulates merge, rebase, reset and cherry-pick on a commit graph and shows the result. On PyPI; 3rd place at the GitKraken Game Jam.", "https://github.com/egekaya1/GitSimulator"],
  ["CoreMetric", "macOS system monitor that runs a small autoencoder on the Neural Engine to flag likely memory leaks.", "https://github.com/egekaya1/CoreMetric"],
  ["NIOChatServer", "WebSocket chat server on SwiftNIO.", "https://github.com/egekaya1/NIOChatServer"],
]

const rows = (items: typeof experience) => (
  <ul>
    {items.map((e) => (
      <li key={e.title}>
        <div className="row">
          <span><b>{e.title}</b>, {e.org}</span>
          <span className="muted">{e.period}</span>
        </div>
        <p>{e.text}</p>
      </li>
    ))}
  </ul>
)

export default function Home() {
  return (
    <main>
      <button className="theme-toggle" aria-label="Toggle dark mode" />
      <header>
        <div>
          <h1>Ege Kaya</h1>
          <p>
            I&apos;m a first-year M.Sc. student in Computer Science at the University of British Columbia, in the
            HCI-NLP Lab. I&apos;m also a research assistant in the{" "}
            <a href="https://nunez-comp-mental-health-cancer-care.github.io/">Nunez Lab</a>, working on explanations
            for an LLM-based cancer-care navigation assistant.
          </p>
          <p>
            My research is mostly on interpretability and evaluation of language models: how their behaviour changes
            under things like quantization, fine-tuning or long conversations, and what changes internally when it
            does. Before UBC I did my B.Sc. in Computer Engineering at Politecnico di Torino, and I&apos;ve done a fair
            amount of systems work too (the Swift runtime, embedded C/C++).
          </p>
          <p className="links">
            <a href="mailto:egekaya360@gmail.com">Email</a>
            <a href="/resume.pdf">CV</a>
            <a href="https://scholar.google.ca/citations?user=6oLyRogAAAAJ&hl=en">Scholar</a>
            <a href="https://github.com/egekaya1">GitHub</a>
            <a href="https://www.linkedin.com/in/ege-kaya/">LinkedIn</a>
          </p>
        </div>
        <div className="photo">
          <Image src={photo} alt="Photo of Ege Kaya" fill preload sizes="240px" />
        </div>
      </header>

      <h2>News</h2>
      <ul className="news">
        {news.map(([date, text, href]) => (
          <li key={text}><span className="muted">{date}</span><span>{href ? <a href={href}>{text}</a> : text}</span></li>
        ))}
      </ul>

      <h2>Papers</h2>
      <ul>
        {papers.map((p) => (
          <li key={p.title}>
            <div className="title">{p.links ? <a href={Object.values(p.links)[0]}>{p.title}</a> : p.title}</div>
            <div>{p.authors}</div>
            <div className="muted"><i>{p.venue}</i>, {p.year}</div>
            <p>{p.summary}</p>
            {p.links && (
              <div className="links">
                {Object.entries(p.links).map(([label, href]) => <a key={label} href={href}>[{label}]</a>)}
                {p.bibtex && <details><summary>[BibTeX]</summary><pre>{p.bibtex}</pre></details>}
              </div>
            )}
          </li>
        ))}
      </ul>

      <h2>Experience</h2>
      {rows(experience)}

      <h2>Projects</h2>
      <ul>
        {projects.map(([title, text, href]) => (
          <li key={title}><b>{title}</b>. {text}{href && <> <a href={href}>[code]</a></>}</li>
        ))}
      </ul>

      <h2>Education</h2>
      {rows(education)}
      <p><b>Awards:</b> KU Leuven CS Scholarship (top ten incoming students); Finalist (top 9), Amazon Robotics Hackathon; 3rd place, GitKraken Game Jam.</p>
      <p><b>Skills:</b> Languages: Python, C, C++, Swift, TypeScript, SQL; ML: PyTorch, scikit-learn, hidden-state probing, activation patching, LoRA, RAG; Systems: Linux, LLDB, Git, Docker, STM32.</p>

      <h2>Other</h2>
      <p>
        I co-chair the Movement &amp; Wellness committee at Green College. I&apos;ve also worked as staff at Italian Tech
        Week and as a blood-donation volunteer with the Turkish Red Crescent. I speak Turkish, Italian and English,
        and I&apos;m slowly learning French. Outside of work I run, go to the gym, am learning guitar, and drink a lot
        of iced coffee.
      </p>

      <footer className="muted">Last updated December 2026.</footer>
    </main>
  )
}
