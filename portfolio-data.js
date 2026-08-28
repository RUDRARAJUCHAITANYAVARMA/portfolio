// Content for the terminal portfolio candidates.
// Block kinds: p (paragraph) · h (entry head, optional r = right-aligned date)
// sub (dim subtitle) · b (bullet) · kv (label/value) · a (link) · blank

export const PROFILE = {
  name: "Chaitanya Varma Rudraraju",
  short: "CHAITANYA",
  role: "Software Engineer",
  company: "HashedIn by Deloitte",
  location: "Bengaluru, Karnataka, India",
  email: "chaitanyarudraraju5210@gmail.com",
  phone: "+91 9182252030",
  tagline: "Python · Django · GraphQL · evolutionary algorithms · reinforcement learning",
  highlights: [
    "Builds an enterprise performance-management platform used by more than 10,000 people across Deloitte.",
    "Created methodtracer, a zero-dependency Python call-tracing tool published on PyPI.",
    "Published research on a hybrid Genetic Algorithm and Reinforcement Learning approach to the Travelling Thief Problem at ICTCS 2025.",
    "Operates dailydigest.in, a serverless daily newsletter powered by GitHub Actions.",
  ],
  links: [
    { t: "github.com/RUDRARAJUCHAITANYAVARMA", href: "https://github.com/RUDRARAJUCHAITANYAVARMA" },
    { t: "linkedin.com/in/chaitanya5210", href: "https://www.linkedin.com/in/chaitanya5210" },
    { t: "pypi.org/project/methodtracer", href: "https://pypi.org/project/methodtracer/" },
    { t: "dailydigest.in", href: "https://dailydigest.in" },
  ],
};

export const SECTIONS = {
  about: {
    label: "about",
    hint: "a short introduction",
    blocks: [
      { k: "p", t: "I am a Software Engineer at HashedIn by Deloitte, where I build production web systems with Python, Django, GraphQL and React." },
      { k: "p", t: "Outside work, I conduct applied research in evolutionary computation and reinforcement learning. My paper on a hybrid Genetic Algorithm and Reinforcement Learning framework for the Travelling Thief Problem was presented at ICTCS 2025 in Jaipur and published by Springer." },
      { k: "p", t: "I also build and maintain two open projects: methodtracer, a zero-dependency Python tracing library published on PyPI, and dailydigest.in, a daily newsletter that runs entirely on scheduled GitHub Actions." },
      { k: "p", t: "I am open to collaborating on research in optimization, metaheuristics and reinforcement learning." },
    ],
  },
  experience: {
    label: "experience",
    hint: "my professional experience",
    blocks: [
      { k: "h", t: "Software Engineer 1 — HashedIn by Deloitte", r: "May 2025 – Present" },
      { k: "sub", t: "Full-time · Bengaluru, Karnataka · Hybrid" },
      { k: "b", t: "Co-developed an enterprise performance-management platform used by more than 10,000 people across Deloitte, giving senior leaders actionable insights into organizational performance." },
      { k: "b", t: "Built and maintained scalable GraphQL APIs and Python (Django) backend services, along with reusable React components that improved delivery speed and application maintainability." },
      { k: "b", t: "Led several proof-of-concepts, delivered product improvements, and resolved critical production incidents with rapid hotfixes, helping improve platform stability and minimize business disruption." },
      { k: "blank" },
      { k: "h", t: "Software Engineer Intern — HashedIn by Deloitte", r: "Feb 2025 – Apr 2025" },
      { k: "sub", t: "Internship · Bengaluru, Karnataka" },
      { k: "b", t: "Worked across the stack with Python, Django, PostgreSQL and React during a three-month internship, which led to a full-time Software Engineer offer." },
    ],
  },
  projects: {
    label: "projects",
    hint: "projects I built and maintain",
    blocks: [
      { k: "h", t: "Daily Digest", r: "Jul 2026 – Present" },
      { k: "sub", t: "Python · Groq · GitHub Actions · Resend" },
      { k: "b", t: "Built and operate a daily newsletter that selects the top 10 news stories and delivers them to subscribers in a concise two-minute read each morning." },
      { k: "b", t: "Designed a fully serverless pipeline using scheduled GitHub Actions for news collection, LLM-based ranking and summarization with the Groq API, and email delivery through Resend, with no infrastructure costs." },
      { k: "a", t: "dailydigest.in", href: "https://dailydigest.in" },
      { k: "blank" },
      { k: "h", t: "methodtracer", r: "Aug 2026 – Present" },
      { k: "sub", t: "Python · CPython internals · PyPI · MIT" },
      { k: "b", t: "Built and published a zero-dependency Python call tracer that uses CPython's sys.settrace hook to show application-level calls while filtering out standard-library and third-party code." },
      { k: "b", t: "Added a second backend using PEP 669 (sys.monitoring, Python 3.12+) with automatic capability detection and fallback, reducing overhead and allowing the tracer to work alongside debuggers and coverage tools." },
      { k: "a", t: "pypi.org/project/methodtracer", href: "https://pypi.org/project/methodtracer/" },
      { k: "p", t: "pip install methodtracer" },
    ],
  },
  research: {
    label: "research",
    hint: "my published research",
    blocks: [
      { k: "h", t: "Hybrid Genetic Algorithm and Reinforcement Learning Framework for Solving the Travelling Thief Problem", r: "Jul 2026" },
      { k: "sub", t: "Springer, Lecture Notes in Networks and Systems, Vol. 1983 · ICTCS 2025, Jaipur, India · pp. 528–538" },
      { k: "b", t: "Developed a hybrid framework that combines Genetic Algorithms with Q-Learning to select genetic operators based on performance feedback. It improved solution quality by up to 4.25% over traditional GA methods across benchmark instances including eil76, kroa100, a280, u159 and ch130." },
      { k: "kv", t: "DOI", v: "10.1007/978-3-032-31119-1_49" },
      { k: "kv", t: "Co-authors", v: "Anwesha Baidya · Manvish Dodda · Surya Natuva · Anisha Radhakrishnan" },
      { k: "a", t: "doi.org/10.1007/978-3-032-31119-1_49", href: "https://doi.org/10.1007/978-3-032-31119-1_49" },
    ],
  },
  skills: {
    label: "skills",
    hint: "languages, frameworks, interests",
    blocks: [
      { k: "kv", t: "Languages", v: "Python · SQL" },
      { k: "kv", t: "Frameworks", v: "Django · GraphQL · React · LangGraph · LangChain" },
      { k: "kv", t: "Databases", v: "PostgreSQL" },
      { k: "kv", t: "Tools", v: "Git · Postman · GitHub Actions · Docker" },
      { k: "kv", t: "Research", v: "Evolutionary algorithms · Reinforcement learning · Metaheuristics" },
      { k: "kv", t: "Interests", v: "Algorithms · DBMS" },
    ],
  },
  education: {
    label: "education",
    hint: "degree and academic work",
    blocks: [
      { k: "h", t: "Amrita Vishwa Vidyapeetham — B.Tech, Computer Science", r: "Oct 2021 – May 2025" },
      { k: "sub", t: "Coimbatore, Tamil Nadu" },
      { k: "b", t: "Relevant coursework includes Data Structures and Algorithms, Computer Organization and Architecture, Operating Systems, Database Management Systems, Computer Networks, Theory of Computation and Embedded Systems." },
      { k: "b", t: "Thesis: Hybrid Genetic Algorithm and Reinforcement Learning Framework for Solving the Travelling Thief Problem, presented at ICTCS 2025 and published by Springer in LNNS Volume 1983." },
    ],
  },
  awards: {
    label: "awards",
    hint: "awards and certifications",
    blocks: [
      { k: "h", t: "Deloitte Raising Superstar Award" },
      { k: "b", t: "Recognized for delivering multiple software modules end to end, maintaining release readiness, leading client demonstrations and resolving high-priority production issues." },
      { k: "blank" },
      { k: "h", t: "Claude Certified Architect – Foundations (CCAR-F)" },
      { k: "sub", t: "Anthropic · verified on Credly" },
    ],
  },
  now: {
    label: "now",
    hint: "my current focus",
    blocks: [
      { k: "b", t: "Improving the PEP 669 backend in methodtracer and writing its documentation." },
      { k: "b", t: "Running Daily Digest, which delivers a newsletter every morning without dedicated server infrastructure." },
      { k: "b", t: "Studying optimization, metaheuristics and reinforcement learning, and looking for research collaborators." },
    ],
  },
  uses: {
    label: "uses",
    hint: "the tools I use",
    blocks: [
      { k: "kv", t: "Languages", v: "Python, occasionally JavaScript" },
      { k: "kv", t: "Backend", v: "Django · GraphQL · PostgreSQL" },
      { k: "kv", t: "LLM work", v: "LangGraph · LangChain · Groq API" },
      { k: "kv", t: "Ship with", v: "Git · GitHub Actions · Docker · GitHub Pages" },
      { k: "kv", t: "Debugging", v: "methodtracer" },
    ],
  },
  contact: {
    label: "contact",
    hint: "email, links, socials",
    blocks: [
      { k: "a", t: "chaitanyarudraraju5210@gmail.com", href: "mailto:chaitanyarudraraju5210@gmail.com" },
      { k: "p", t: "+91 9182252030" },
      { k: "blank" },
      { k: "a", t: "github.com/RUDRARAJUCHAITANYAVARMA", href: "https://github.com/RUDRARAJUCHAITANYAVARMA" },
      { k: "a", t: "linkedin.com/in/chaitanya5210", href: "https://www.linkedin.com/in/chaitanya5210" },
      { k: "a", t: "pypi.org/project/methodtracer", href: "https://pypi.org/project/methodtracer/" },
      { k: "a", t: "dailydigest.in", href: "https://dailydigest.in" },
    ],
  },
  resume: {
    label: "resume",
    hint: "download the PDF",
    blocks: [
      { k: "p", t: "One page, current as of August 2026." },
      { k: "a", t: "Chaitanya_Varma_Rudraraju_Resume.pdf", href: "Chaitanya_Varma_Rudraraju_Resume.pdf" },
    ],
  },
};

export const ORDER = ["about", "experience", "projects", "research", "skills", "education", "awards", "now", "uses", "contact", "resume"];

// 5-row block glyphs for the ASCII banner
const GLYPHS = {
  A: [" ████ ", "██  ██", "██████", "██  ██", "██  ██"],
  C: [" █████", "██    ", "██    ", "██    ", " █████"],
  H: ["██  ██", "██  ██", "██████", "██  ██", "██  ██"],
  I: ["██████", "  ██  ", "  ██  ", "  ██  ", "██████"],
  N: ["██  ██", "███ ██", "██████", "██ ███", "██  ██"],
  T: ["██████", "  ██  ", "  ██  ", "  ██  ", "  ██  "],
  Y: ["██  ██", " ████ ", "  ██  ", "  ██  ", "  ██  "],
  R: ["█████ ", "██  ██", "█████ ", "██ ██ ", "██  ██"],
  U: ["██  ██", "██  ██", "██  ██", "██  ██", " ████ "],
  D: ["█████ ", "██  ██", "██  ██", "██  ██", "█████ "],
  J: ["    ██", "    ██", "    ██", "██  ██", " ████ "],
  " ": ["      ", "      ", "      ", "      ", "      "],
};

export function banner(word) {
  const letters = word.toUpperCase().split("").map((ch) => GLYPHS[ch] || GLYPHS[" "]);
  return [0, 1, 2, 3, 4].map((r) => letters.map((g) => g[r]).join(" "));
}
