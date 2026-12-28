import type { SkillGroup } from "./types";

/**
 * Skills, grouped. Add a skill = add a string. Add a group = copy an object.
 * Icons available: code, brain, bot, server, database, wrench, chart, shield
 */
export const skillGroups: SkillGroup[] = [
  {
    name: "LLM Engineering",
    icon: "bot",
    skills: [
      "RAG",
      "Hybrid Search (BM25 + Embeddings)",
      "Reranking",
      "Retrieval Evaluation",
      "Model Context Protocol (MCP)",
      "AI Agents & Tool Calling",
      "Structured Output",
      "Guardrails & Human-in-the-loop",
      "Prompt Engineering",
      "LangChain",
      "On-device AI (Gemini Nano)",
    ],
  },
  {
    name: "Machine Learning",
    icon: "brain",
    skills: [
      "PyTorch",
      "TensorFlow / Keras",
      "scikit-learn",
      "NLP",
      "Deep Learning",
      "Recommender Systems",
      "Off-policy Evaluation",
      "Model Evaluation & Ablations",
      "FAISS",
    ],
  },
  {
    name: "Models & APIs",
    icon: "brain",
    skills: ["Claude API", "OpenAI API", "Gemini API", "Groq", "Ollama", "Open-weight LLMs"],
  },
  {
    name: "Languages",
    icon: "code",
    skills: ["Python", "TypeScript", "JavaScript", "SQL", "Java"],
  },
  {
    name: "Backend & Web",
    icon: "server",
    skills: ["FastAPI", "Flask", "Node.js", "Express", "React", "Next.js", "Tailwind CSS", "Streamlit", "REST APIs"],
  },
  {
    name: "Data",
    icon: "database",
    skills: ["pandas", "NumPy", "MySQL", "SQLite", "Matplotlib / Seaborn", "Plotly", "Data Visualization"],
  },
  {
    name: "Shipping & Tooling",
    icon: "wrench",
    skills: ["Git & GitHub", "GitHub Actions (CI)", "pytest", "Render", "Claude Code", "Kiro", "Jupyter"],
  },
];

/** The scrolling marquee under the hero. Order is display order. */
export const marquee = [
  "Python",
  "TypeScript",
  "PyTorch",
  "RAG",
  "MCP",
  "AI Agents",
  "FastAPI",
  "React",
  "Next.js",
  "scikit-learn",
  "TensorFlow",
  "LangChain",
  "Claude API",
  "Gemini",
  "OpenAI",
  "Groq",
  "FAISS",
  "GitHub Actions",
  "pytest",
  "SQL",
];
