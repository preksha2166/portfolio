/**
 * Who you are. Edit any text here and the whole site updates.
 */
export const profile = {
  name: "Preksha Dewoolkar",
  firstName: "Preksha",
  initials: "PD",
  /** rotating words in the hero headline */
  roles: ["AI Engineer", "ML Engineer", "Forward Deployed Engineer", "LLM & Agent Builder"],
  headline: "I build AI products people can trust.",
  motto: "AI suggests, code decides.",
  summary:
    "M.S. in Artificial Intelligence student at Northeastern University in Seattle. I ship LLM applications end to end: RAG systems with real retrieval evals, MCP servers, agents with guardrails and human checkpoints, and on-device AI. I like the part after the demo: talking to users, adding guardrails, measuring quality and shipping something that works.",
  location: "Seattle, WA",
  timezone: "America/Los_Angeles",
  email: "officialpreksha2166@gmail.com",
  /** small status pill in the hero; set to "" to hide */
  availability: "Open to AI · ML · FDE roles for 2027",
  photo: "/images/preksha.jpg",
  avatar: "/images/avatar.jpg",
  /** put a PDF in /public (e.g. /Preksha_Dewoolkar_Resume.pdf) and set the path here to show a Resume button */
  resumeUrl: "",
  siteUrl: "https://prekshadewoolkar.vercel.app",
  githubUser: "preksha2166",
  leetcodeUser: "PrekshaDewoolkar",
  mediumUser: "officialpreksha2166",
  /** the "How I build" principles in the About section */
  principles: [
    {
      title: "Code decides, AI explains",
      body: "Trained models or deterministic code make the call; the LLM explains it. In SignalSift, code checks every quote the LLM pulls against the transcript.",
    },
    {
      title: "People approve what matters",
      body: "Kharcha pays only inside limits you approved. In TAlly no grade counts until the TA approves it. Humans stay in the loop where it counts.",
    },
    {
      title: "Private by default",
      body: "TAlly grades on the TA's own laptop. hybrid-rag-eval strips personal data before indexing and checks permissions before it ranks anything.",
    },
    {
      title: "Ship it and measure it",
      body: "Live demos people can try, and offline evaluation before I trust a number. In hybrid-rag-eval a CI gate blocks any change that makes search worse.",
    },
  ],
};

export type Profile = typeof profile;
