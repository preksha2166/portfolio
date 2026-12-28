import type { Achievement } from "./types";

/**
 * Hackathons, patent, research, talks. Newest first.
 * `project` can point at a project slug from content/projects.ts so the card links to it.
 */
export const achievements: Achievement[] = [
  { kind: "hackathon", title: "Atlassian Codegeist 2026", detail: "Flake Doctor for Jira: Forge app with a Rovo agent that triages flaky tests inside Jira.", date: "2026-12", project: "flake-doctor" },
  { kind: "hackathon", title: "HETIC AI Agents for Founders 2026", detail: "SignalSift: interview-synthesis agent with verified quotes and a human checkpoint.", date: "2026-12", project: "signalsift" },
  { kind: "showcase", title: "Northeastern Seattle Showcase", detail: "Demoed flake-doctor to engineers and students: \"We face this all the time.\"", date: "2026-12", project: "flake-doctor" },
  { kind: "hackathon", title: "Kiroween 2026", detail: "Deadline Reaper: deterministic grade-rescue planner built spec-first in Kiro.", date: "2026-12", project: "deadline-reaper" },
  { kind: "hackathon", title: "#BuildHybridAI 2026 (Google)", detail: "TAlly: on-device Gemini Nano grading copilot with hybrid inference.", date: "2026-11", project: "tally" },
  { kind: "hackathon", title: "PayPal AI Hackathon 2026", detail: "Kharcha: AI money copilot with a code-enforced payment guard (29k+ participants).", date: "2026-11", project: "kharcha" },
  { kind: "hackathon", title: "ForgeHacks 2026 · AI + Cybersecurity", detail: "VisaShield: scam detector whose verdict an LLM cannot be prompt-injected into changing.", date: "2026-10", project: "visashield" },
  { kind: "hackathon", title: "Defense Tech Jam Seattle 2026", detail: "TRUSTLINE: ABYSS, a game about calibrated trust in an AI teammate (team of 4).", date: "2026-10", project: "trustline-abyss" },
  { kind: "talk", title: "Hackathon Mastery Workshop", detail: "Invited lecture for the CogniScience club; letter of appreciation from the principal.", date: "2025-10" },
  { kind: "hackathon", title: "Odoo Hackathon 2025", detail: "StackIt: AI-assisted Q&A platform (team of 3).", date: "2025-07", project: "stackit" },
  { kind: "hackathon", title: "Bitathon 2025 · Goa Institute of Management × SAS", detail: "Data analytics & mining championship: financial distress prediction.", date: "2025-02", project: "financial-distress" },
  { kind: "hackathon", title: "1M1B Sust-AI-nability Challenge 2025", detail: "AI-driven sustainability solution, with IBM SkillsBuild.", date: "2025-03" },
  { kind: "hackathon", title: "TVS Credit E.P.I.C 6.0 Analytics Challenge", detail: "National analytics challenge participant.", date: "2024-08" },
  { kind: "hackathon", title: "Smart India Hackathon", detail: "National hackathon participant.", date: "2024" },
  { kind: "patent", title: "Patent filed (India)", detail: "\"A Tutor System and Method for Providing a Personalized and Adaptive Learning Experience\": hybrid recommender + RAG tutor. Patent pending.", date: "2025", project: "engagement-vs-learning" },
  { kind: "research", title: "Review papers", detail: "Authored review papers on Synthetic Data Generation and on AI for Secure Autonomous Systems.", date: "2025" },
  { kind: "research", title: "Aavishkar Research Convention", detail: "Presented an AI CRM and analytics dashboard for small-business support.", date: "2025" },
];
