import type { Certification } from "./types";

/**
 * Certifications. Add one = copy a line. `highlight: true` pins it to the top row.
 * `area` decides which filter chip it appears under.
 */
export const certifications: Certification[] = [
  // ── Highlighted ──
  { title: "OCI Generative AI Professional", issuer: "Oracle", date: "2025-11", area: "AI & ML", highlight: true },
  { title: "OCI Data Science Professional", issuer: "Oracle", date: "2025-11", area: "Data Science", highlight: true },
  { title: "OCI AI Foundations Associate", issuer: "Oracle", date: "2025-11", area: "AI & ML", highlight: true },
  { title: "Machine Learning Master Certification", issuer: "Altair", date: "2025-05", area: "AI & ML", highlight: true },
  { title: "Data Engineering Master Certification", issuer: "Altair", date: "2025-05", area: "Data Science", highlight: true },
  { title: "Data Science Master Virtual Internship", issuer: "Altair", date: "2025-06", area: "Data Science", highlight: true },

  // ── AI & ML ──
  { title: "Machine Learning Professional Certification", issuer: "Altair", date: "2025-04", area: "AI & ML" },
  { title: "Applications & Use Cases Master Certification", issuer: "Altair", date: "2025-05", area: "AI & ML" },
  { title: "Applications & Use Cases Professional Certification", issuer: "Altair", date: "2025-04", area: "AI & ML" },
  { title: "Prompt Design in Vertex AI — Skill Badge", issuer: "Google Cloud", date: "2024-05", area: "AI & ML" },
  { title: "Analyze Sentiment with Natural Language API — Skill Badge", issuer: "Google Cloud", date: "2025-04", area: "AI & ML", href: "https://www.credly.com/go/CsohxfUm" },
  { title: "Introduction to Artificial Intelligence", issuer: "Infosys Springboard", date: "2025-06", area: "AI & ML" },
  { title: "Natural Language Processing for Developers", issuer: "Infosys Springboard", date: "2025-04", area: "AI & ML" },
  { title: "AI + Sustainability Internship (IBM SkillsBuild)", issuer: "1M1B Foundation", date: "2025-03", area: "AI & ML" },
  { title: "Getting Started with Bard", issuer: "Great Learning", date: "2024-04", area: "AI & ML" },

  // ── Data Science ──
  { title: "Data Science Methodology", issuer: "IBM · Coursera", date: "2025-07", area: "Data Science", href: "https://www.credly.com/badges/eeb0cd9d-93a1-4f83-b409-2bc726f39af7" },
  { title: "Python Project for Data Science", issuer: "IBM · Coursera", date: "2025-07", area: "Data Science", href: "https://www.credly.com/badges/a84cb624-b20b-4d67-bf9d-9bece6289ef4" },
  { title: "Data Engineering Professional Certification", issuer: "Altair", date: "2025-04", area: "Data Science" },
  { title: "Data Science Foundation Certification", issuer: "Infosys Springboard", date: "2025-06", area: "Data Science" },
  { title: "Python for Data Science", issuer: "Infosys Springboard", date: "2025-05", area: "Data Science" },
  { title: "Statistical Inference using Python", issuer: "Infosys Springboard", date: "2025-06", area: "Data Science" },
  { title: "Probability Distributions using Python", issuer: "Infosys Springboard", date: "2025-06", area: "Data Science" },
  { title: "Basics of Linear Algebra using Python", issuer: "Infosys Springboard", date: "2025-06", area: "Data Science" },
  { title: "Introduction to Data Science", issuer: "Infosys Springboard", date: "2025-04", area: "Data Science" },
  { title: "Career Essentials in Data Analysis", issuer: "Microsoft · LinkedIn", date: "2025-02", area: "Data Science" },
  { title: "Learning Data Analytics: Foundations", issuer: "LinkedIn Learning", date: "2025-02", area: "Data Science" },
  { title: "Introduction to Career Skills in Data Analytics", issuer: "LinkedIn Learning", date: "2025-02", area: "Data Science" },
  { title: "Data Visualisation Job Simulation", issuer: "Tata · Forage", date: "2024-12", area: "Data Science" },
  { title: "Master SQL for Data Science", issuer: "Online course", date: "2025-07", area: "Data Science" },

  // ── Cloud ──
  { title: "Platform Administration Master Certification", issuer: "Altair", date: "2025-05", area: "Cloud" },
  { title: "Protect Sensitive Data with DLP — Skill Badge", issuer: "Google Cloud", date: "2025-04", area: "Cloud" },
  { title: "Set Up an App Dev Environment — Skill Badge", issuer: "Google Cloud", date: "2025-06", area: "Cloud" },
  { title: "Store, Process & Manage Data — Skill Badge", issuer: "Google Cloud", date: "2025-06", area: "Cloud" },
  { title: "Monitor & Manage Cloud Resources — Skill Badge", issuer: "Google Cloud", date: "2025-06", area: "Cloud" },
  { title: "Implement Load Balancing on Compute Engine — Skill Badge", issuer: "Google Cloud", date: "2025-06", area: "Cloud" },

  // ── Security & Networking ──
  { title: "CCNA: Introduction to Networks", issuer: "Cisco Networking Academy", date: "2025-01", area: "Security & Networking" },
  { title: "Cybersecurity Essentials", issuer: "Cisco Networking Academy", date: "2024-12", area: "Security & Networking" },
  { title: "Introduction to Cybersecurity", issuer: "Cisco Networking Academy", date: "2025-02", area: "Security & Networking" },
  { title: "Introduction to Packet Tracer", issuer: "Cisco Networking Academy", date: "2024-12", area: "Security & Networking" },
  { title: "Networking and Web Technology", issuer: "Infosys Springboard", date: "2025-04", area: "Security & Networking" },

  // ── Programming ──
  { title: "Python Essentials 1", issuer: "Cisco · Python Institute", date: "2025-02", area: "Programming" },
  { title: "Python Essentials 2", issuer: "Cisco · Python Institute", date: "2025-02", area: "Programming" },
  { title: "Data Structures and Algorithms", issuer: "Infosys Springboard", date: "2023-10", area: "Programming" },
  { title: "Software Engineering & Agile Development", issuer: "Infosys Springboard", date: "2025-06", area: "Programming" },
  { title: "JavaScript", issuer: "Infosys Springboard", date: "2025-04", area: "Programming" },
  { title: "HTML5", issuer: "Infosys Springboard", date: "2025-04", area: "Programming" },
  { title: "CSS3", issuer: "Infosys Springboard", date: "2025-04", area: "Programming" },
  { title: "Python, Java & C (Spoken Tutorial)", issuer: "IIT Bombay", date: "2024", area: "Programming" },

  // ── Professional Skills ──
  { title: "Pragati: Path to Future — Cohort 5", issuer: "Infosys Springboard", date: "2025-09", area: "Professional Skills" },
  { title: "Design Thinking", issuer: "Infosys Springboard", date: "2025-03", area: "Professional Skills" },
  { title: "Building Creative Confidence", issuer: "Infosys Springboard", date: "2025-05", area: "Professional Skills" },
  { title: "Basics of Business Communication", issuer: "Infosys Springboard", date: "2025-03", area: "Professional Skills" },
  { title: "Effective Time Management", issuer: "Infosys Springboard", date: "2025-05", area: "Professional Skills" },
  { title: "Introduction to Digital Marketing", issuer: "Infosys Springboard", date: "2025-03", area: "Professional Skills" },
];
