// All site content lives here. Keep in sync with public/resume.pdf.

export const profile = {
  name: "Ege Kaya",
  email: "egekaya360@gmail.com",
  links: {
    cv: "/resume.pdf",
    scholar: "https://scholar.google.ca/citations?user=6oLyRogAAAAJ&hl=en",
    github: "https://github.com/egekaya1",
    linkedin: "https://www.linkedin.com/in/ege-kaya/",
  },
  description:
    "M.Sc. student in Computer Science at UBC. Language model interpretability and evaluation, explainable AI.",
}

export const lastUpdated = "December 2026"

export type NewsItem = { date: string; text: string; href?: string }

export const news: NewsItem[] = [
  { date: "Nov 2026", text: "Preprint on 4-bit quantization and refusal behaviour is on arXiv.", href: "https://arxiv.org/abs/2611.22186" },
  { date: "Nov 2026", text: "Ran an explainable-AI workshop at the BC Cancer Summit (about 100 attendees)." },
  { date: "Sep 2026", text: "Started my M.Sc. at UBC." },
  { date: "Sep 2026", text: "Finished my B.Sc. at Politecnico di Torino and wrapped up Google Summer of Code." },
]

export type Publication = {
  title: string
  /** Full author list in order; the site owner's name is bolded. */
  authors: string[]
  venue: string
  year: string
  summary: string
  links?: { label: string; href: string }[]
  bibtex?: string
}

export const selfName = "Ege Kaya"

export const publications: Publication[] = [
  {
    title: "Is 4-Bit Quantization More Than Noise to a Chat Model's Safety Behaviour? Attributing Behavioural Shifts with Matched Perturbations",
    authors: ["Ege Kaya"],
    venue: "arXiv preprint arXiv:2611.22186",
    year: "2026",
    summary:
      "4-bit quantization shifts refusal behaviour in small chat models, in opposite directions for Qwen2.5 and Llama-3.2. Matched-perturbation controls show the shift comes from the specific rounding error, not its size, and perplexity doesn't catch it.",
    links: [
      { label: "arXiv", href: "https://arxiv.org/abs/2611.22186" },
      { label: "PDF", href: "https://arxiv.org/pdf/2611.22186" },
      { label: "Code", href: "https://github.com/egekaya1/qrefusal" },
    ],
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
    authors: ["Ege Kaya", "Cristina Conati", "John-Jose Nunez", "et al."],
    venue: "In preparation",
    year: "2026",
    summary:
      "Workshop results on which explanation types and formats (text, visual, conversational) participants wanted from a cancer-care navigation assistant, and when it should point to supportive resources instead of answering directly.",
  },
  {
    title: "AI-Supported Collaboration in Team-Based Primary Healthcare: A Rapid Scoping Review",
    authors: ["Samir Damji", "Ege Kaya", "Cristina Conati", "et al."],
    venue: "In preparation",
    year: "2027",
    summary:
      "Scoping review of how AI is used to support collaboration between providers in team-based primary care, and the technical, social and ethical issues in integrating it. I'm helping with data extraction; writing starts next term.",
    links: [{ label: "Protocol", href: "https://osf.io/te2pg" }],
  },
  {
    title: "Benign Context Erodes Prompt-Level Secrecy",
    authors: ["Ege Kaya", "Finn Vamosi"],
    venue: "Manuscript",
    year: "2026",
    summary:
      "Ordinary, non-adversarial conversation is enough to get a model to reveal information its prompt tells it to withhold. We use hidden-state probing and activation patching to look at what changes internally.",
  },
  {
    title: "An Empirical Analysis of Finetuned Teachers in Subliminal Learning",
    authors: ["Ege Kaya", "Erell Boutin", "Zung Nguyen", "Finn Vamosi"],
    venue: "Manuscript",
    year: "2026",
    summary:
      "Looks at when traits of a fine-tuned teacher model show up in a student, and how that relates to the teacher's weight updates and LoRA configuration.",
  },
]

export type Entry = {
  title: string
  org: string
  href?: string
  period: string
  text: string
}

export const experience: Entry[] = [
  {
    title: "Graduate Research Assistant",
    org: "Nunez Lab, UBC",
    href: "https://nunez-comp-mental-health-cancer-care.github.io/",
    period: "Sep 2026 – present",
    text: "With Dr. John-Jose Nunez and Dr. Cristina Conati, working on explanations for an LLM/RAG-based assistant that helps people find oncology and supportive-care information. I designed and led a two-hour workshop at the BC Cancer Summit where attendees used the chatbot and gave feedback.",
  },
  {
    title: "Google Summer of Code",
    org: "Swift (Concurrency runtime)",
    href: "https://github.com/swiftlang/swift/pull/90547",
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

export type Project = { title: string; text: string; href?: string }

export const projects: Project[] = [
  {
    title: "Virtual staining: a literature review",
    text: "CPSC 540 project with Amin Abdolkhani and Gavin MacAulay on predicting multiplex protein images from H&E slides. Our main point is that better paired training data explains more of the recent progress than better models, and that reported metrics aren't comparable across papers.",
  },
  {
    title: "Gravitational lens detection",
    text: "ResNet-18 classifiers for strong-lens detection under 100:1 class imbalance, for ML4SCI/DeepLense. 0.988 AUC on detection, 0.992 on substructure classification.",
  },
  {
    title: "GitSimulator",
    text: "Simulates merge, rebase, reset and cherry-pick on a commit graph and shows the result. On PyPI; 3rd place at the GitKraken Game Jam.",
    href: "https://github.com/egekaya1/GitSimulator",
  },
  {
    title: "CoreMetric",
    text: "macOS system monitor that runs a small autoencoder on the Neural Engine to flag likely memory leaks.",
    href: "https://github.com/egekaya1/CoreMetric",
  },
  {
    title: "NIOChatServer",
    text: "WebSocket chat server on SwiftNIO.",
    href: "https://github.com/egekaya1/NIOChatServer",
  },
]

export const education = [
  {
    title: "M.Sc. Computer Science (thesis)",
    org: "University of British Columbia",
    period: "2026 – 2028 (expected)",
    note: "Coursework: Analysis of NLP Models, Open Questions in NLP, Machine Learning Theory, AI Evaluation, Reinforcement Learning, Human-Computer Interaction.",
  },
  {
    title: "B.Sc. Computer Engineering",
    org: "Politecnico di Torino",
    period: "2023 – 2026",
    note: "Final mark 101/110 (91.8%). EDISU scholarship.",
  },
]

export const honours = [
  "KU Leuven CS Scholarship (top ten incoming students)",
  "Finalist (top 9), Amazon Robotics Hackathon",
  "3rd place, GitKraken Game Jam",
]

export const skills = [
  { label: "Languages", items: "Python, C, C++, Swift, TypeScript, SQL" },
  { label: "ML", items: "PyTorch, scikit-learn, hidden-state probing, activation patching, LoRA, RAG" },
  { label: "Systems", items: "Linux, LLDB, Git, Docker, STM32" },
]
