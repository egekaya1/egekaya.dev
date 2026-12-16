// Single source of truth for site content. Keep in sync with public/resume.pdf.

export const profile = {
  name: "Ege Kaya",
  role: "M.Sc. Student, Computer Science",
  affiliation: "University of British Columbia",
  location: "Vancouver, BC",
  email: "egekaya360@gmail.com",
  links: {
    scholar: "https://scholar.google.ca/citations?user=6oLyRogAAAAJ&hl=en",
    github: "https://github.com/egekaya1",
    linkedin: "https://www.linkedin.com/in/ege-kaya/",
    cv: "/resume.pdf",
  },
  description:
    "Ege Kaya is an M.Sc. Computer Science student at UBC working on NLP interpretability, AI safety, explainable and human-centred AI, and low-level systems engineering.",
}

export const interests = [
  "NLP interpretability & analysis",
  "Evaluation of language models",
  "AI safety",
  "Explainable AI",
  "Human–AI interaction",
]

export const news = [
  { date: "Nov 2026", text: "My first paper is out on arXiv: Is 4-Bit Quantization More Than Noise to a Chat Model's Safety Behaviour?", href: "https://arxiv.org/abs/2611.22186" },
  { date: "Nov 2026", text: "Presented our work on explainable cancer-care chatbots at a 100-person stakeholder workshop I ran at the BC Cancer Summit (19 Nov), gathering feedback from patients, caregivers, clinicians, and researchers." },
  { date: "Sep 2026", text: "Started my M.Sc. in Computer Science at UBC, joining the HCI-NLP Lab." },
  { date: "Sep 2026", text: "Graduated from Politecnico di Torino with a B.Sc. in Computer Engineering (101/110)." },
  { date: "Sep 2026", text: "Wrapped up Google Summer of Code on the Swift Concurrency runtime." },
]

export type Publication = {
  title: string
  /** Full author list in order; the site owner's name is highlighted. */
  authors: string[]
  venue: string
  year: string
  status: "Preprint" | "Manuscript" | "In preparation"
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
    status: "Preprint",
    summary:
      "Most chat models on phones and laptops are 4-bit copies of the model that was safety-tested. In a pre-registered study of three small chat models, 4-bit quantization shifts refusal in opposite directions: Qwen2.5 continues prefilled harmful replies more often, while Llama-3.2 refuses more jailbreaks, including harmless requests phrased like one. Rebuilding each model with matched fake rounding errors (shuffled, Gaussian, mirrored and scaled) shows the shift follows the specific rounding error rather than its size, and that a perplexity check misses it.",
    links: [
      { label: "arXiv", href: "https://arxiv.org/abs/2611.22186" },
      { label: "PDF", href: "https://arxiv.org/pdf/2611.22186" },
      { label: "Code & labels", href: "https://github.com/egekaya1/qrefusal" },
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
    title: "Benign Context Erodes Prompt-Level Secrecy",
    authors: ["Ege Kaya", "Finn Vamosi"],
    venue: "Manuscript",
    year: "2026",
    status: "Manuscript",
    summary:
      "Can a language model keep information it has been told to withhold? Ordinary, benign conversation is enough to wear down prompt-level secrecy, with no adversarial attack needed. We use hidden-state probing and activation patching to study what changes inside the model.",
  },
  {
    title: "An Empirical Analysis of Finetuned Teachers in Subliminal Learning",
    authors: ["Ege Kaya", "Erell Boutin", "Zung Nguyen", "Finn Vamosi"],
    venue: "Manuscript",
    year: "2026",
    status: "Manuscript",
    summary:
      "Can behavioural traits of a fine-tuned teacher model emerge in a student? We study how weight updates and LoRA configurations relate to that transfer.",
  },
  {
    title: "What Do People Want Explained by an AI Cancer Care Navigator? Results of the Explainable AI Workshop, BC Cancer Summit 2026",
    authors: ["Ege Kaya", "John-Jose Nunez", "et al."],
    venue: "Manuscript in preparation",
    year: "2026",
    status: "In preparation",
    summary:
      "What explanations should a cancer-navigation assistant give, and in what form? Draws on a review of healthcare XAI, trust and personalised explanations, and on participant data from the BC Cancer Summit 2026 workshop, comparing explanation types, text, visual and conversational formats, and direct versus supportive-resource recommendations.",
  },
]

export type ExperienceItem = {
  role: string
  org: string
  place: string
  period: string
  kind: "Research" | "Engineering"
  /** Optional group within the organisation, linked next to it. */
  group?: { label: string; href: string }
  points: string[]
}

export const experience: ExperienceItem[] = [
  {
    role: "Graduate Research Assistant",
    org: "UBC",
    group: { label: "Nunez Lab", href: "https://nunez-comp-mental-health-cancer-care.github.io/" },
    place: "Vancouver, BC",
    period: "Sep 2026 – Present",
    kind: "Research",
    points: [
      "Lead the explainability research for an LLM- and RAG-based cancer-care navigation assistant connecting users with oncology and supportive-care information, working with Dr. John-Jose Nunez.",
      "Study how recommendations should communicate evidence: why a recommendation was made, how it is grounded, and when to suggest further resources in sensitive situations.",
      "Designed and ran a two-hour stakeholder workshop at the BC Cancer Summit for about 100 attendees, presenting our work and gathering feedback through hands-on chatbot sessions and round-table discussion among patients, caregivers, clinicians and researchers.",
    ],
  },
  {
    role: "Google Summer of Code Contributor",
    org: "Swift · Concurrency Runtime",
    place: "Remote",
    period: "May 2026 – Sep 2026",
    kind: "Engineering",
    points: [
      "Implemented a 64-shard global task registry in the Swift Concurrency runtime so suspended async tasks are discoverable by debuggers and crash-analysis tools.",
      "Designed concurrent C++ data structures and synchronization paths, keeping overhead below 5% on the Swift benchmark suite.",
      "Extended LLDB Python tooling for live task enumeration and contributed to signal-safe crash-backtrace integration.",
    ],
  },
  {
    role: "Student ML Engineer & Researcher",
    org: "Politecnico di Torino",
    place: "Turin, Italy",
    period: "Feb 2026 – Jul 2026",
    kind: "Research",
    points: [
      "Developed models predicting student academic trajectories from institutional data, from feature engineering and cohort analysis to evaluation.",
      "Built data-processing and evaluation pipelines for large tabular datasets and supported integration of AI class-support tools.",
    ],
  },
  {
    role: "Software Engineer Intern",
    org: "Parma Calcio 1913",
    place: "Parma, Italy",
    period: "Sep 2025 – Feb 2026",
    kind: "Engineering",
    points: [
      "Built production React/TypeScript applications for medical-staff workflow management and operational tooling.",
      "Implemented AWS S3/CDN asset delivery and real-time data pipelines, cutting load times by 80% with Lighthouse scores above 99.",
    ],
  },
  {
    role: "Embedded Software Engineer",
    org: "PoliTO Rocket Team",
    place: "Turin, Italy",
    period: "Feb 2025 – Feb 2026",
    kind: "Engineering",
    points: [
      "Wrote STM32 flight software in C/C++: peripheral drivers, watchdogs, fault handling and SWD debugging under real-time constraints.",
      "Built internal tools used by 150+ team members, reducing administrative overhead by 95%.",
    ],
  },
]

export type Project = {
  title: string
  description: string
  highlight?: string
  tags: string[]
  github?: string
}

export const projects: Project[] = [
  {
    title: "Virtual Staining: A Literature Review",
    description: "Course review (CPSC 540, UBC) with Amin Abdolkhani and Gavin MacAulay of methods that predict costly multiplex protein images from routine H&E slides, covering GAN, diffusion and pathology foundation models.",
    highlight: "Argues that better-paired training data explain more of recent progress than better models, and that headline metrics across papers are not comparable",
    tags: ["Literature review", "Computational pathology", "Generative models"],
  },
  {
    title: "Gravitational Lens Detection",
    description: "ResNet-18 models for strong-lens detection under 100:1 class imbalance, for ML4SCI / DeepLense.",
    highlight: "0.9877 AUC · 96.9% sensitivity · 0.9919 AUC on substructure classification",
    tags: ["Python", "PyTorch"],
  },
  {
    title: "GitSimulator",
    description: "DAG-based simulation engine for merge, rebase, reset and cherry-pick with a live commit-graph view. Published on PyPI.",
    highlight: "135+ integration tests · 3rd place, GitKraken Game Jam",
    tags: ["Python", "CI/CD", "PyPI"],
    github: "https://github.com/egekaya1/GitSimulator",
  },
  {
    title: "CoreMetric",
    description: "Privacy-first macOS system monitor that runs a reconstruction autoencoder on the Apple Neural Engine to flag memory leaks.",
    tags: ["Swift", "Core ML"],
    github: "https://github.com/egekaya1/CoreMetric",
  },
  {
    title: "NIOChatServer",
    description: "Real-time WebSocket chat server built on SwiftNIO, focused on high-performance async networking.",
    tags: ["Swift", "SwiftNIO"],
    github: "https://github.com/egekaya1/NIOChatServer",
  },
]

export const education = [
  {
    school: "University of British Columbia",
    degree: "M.Sc. in Computer Science (thesis-based)",
    place: "Vancouver, BC",
    period: "Sep 2026 – Jun 2028",
    details: [
      "Member of the HCI-NLP Lab.",
      "Coursework: Analysis of NLP Models, Open Questions in NLP, Machine Learning Theory, AI Evaluation, Reinforcement Learning, Human-Computer Interaction.",
    ],
  },
  {
    school: "Politecnico di Torino",
    degree: "B.Sc. in Computer Engineering",
    place: "Turin, Italy",
    period: "Sep 2023 – Sep 2026",
    details: [
      "Average 91.7%, final mark 101/110 (91.8%). Full merit scholarship.",
      "Coursework: Computer Architecture, Algorithms and Data Structures, Operating Systems, Object-Oriented Programming, Programming Techniques, Computer Networks, Introduction to Databases, Introduction to Data Science and Visualization, Digital Electronics Design, Signal Analysis and Processing, Automatic Control, Cybersecurity and National Defence, Linear Algebra and Geometry, Mathematical Methods for Computer Science, Mathematical Analysis I and II.",
    ],
  },
]

export const honours = [
  "Top 9 finalist, Amazon Robotics Hackathon",
  "3rd place, GitKraken Game Jam (GitSimulator)",
  "KU Leuven CS Scholarship, selected among the top ten incoming students",
]

export const skills = [
  { label: "ML & Research", items: "PyTorch, scikit-learn, LLM evaluation, probing & activation patching, RAG, XAI, computer vision" },
  { label: "Languages", items: "Python, C, C++, Swift, TypeScript, Java, SQL" },
  { label: "Systems & Tools", items: "Linux, LLDB, STM32, React, Next.js, PostgreSQL, AWS, Docker, CI/CD" },
]
