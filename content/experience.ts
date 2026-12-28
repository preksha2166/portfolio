import type { TimelineItem } from "./types";

/**
 * Education, work and leadership. Newest first.
 * Leave `end` out (or "") to show "Present".
 */
export const timeline: TimelineItem[] = [
  {
    kind: "education",
    title: "M.S. in Artificial Intelligence",
    org: "Northeastern University · Khoury College",
    place: "Seattle, WA",
    start: "2026-09",
    end: "2028-05",
    points: [
      "Graduate coursework in AI, machine learning and software engineering for data-intensive systems.",
      "Presented flake-doctor at Northeastern's Seattle project showcase.",
    ],
    tags: ["AI", "ML", "Software Engineering"],
  },
  {
    kind: "work",
    title: "AI Engineer & UI/UX Designer",
    org: "BuildVerse Studio (Freelance)",
    place: "Remote",
    start: "2025-11",
    end: "2026-05",
    points: [
      "Delivered AI-powered web apps and MVPs for client businesses, owning the path from requirements and Figma design to a deployed front end.",
      "Turned non-technical client goals into scoped AI features, prototyped them with LLM APIs and iterated with clients through launch.",
    ],
    tags: ["LLM APIs", "Client delivery", "Figma", "React"],
  },
  {
    kind: "leadership",
    title: "Content Head, CogniScience (AI & Data Science Club)",
    org: "Shah & Anchor Kutchhi Engineering College",
    place: "Mumbai, India",
    start: "2023-03",
    end: "2026-05",
    points: [
      "Led the content team for AI Awareness Week, a BigQuery ML seminar and a Hackathon Mastery Workshop.",
      "Invited to give the Hackathon Mastery Workshop lecture (Oct 2025), recognised with a letter of appreciation.",
    ],
    tags: ["Leadership", "Teaching", "Events"],
  },
  {
    kind: "work",
    title: "Data Science Master Virtual Internship",
    org: "Altair",
    place: "Remote",
    start: "2025-04",
    end: "2025-06",
    points: ["Completed Altair's data science track across machine learning, data engineering, applications and platform administration, earning Master certifications."],
    tags: ["Machine Learning", "Data Engineering"],
  },
  {
    kind: "work",
    title: "AI + Sustainability Intern",
    org: "1M1B Foundation × IBM SkillsBuild",
    place: "Remote",
    start: "2025-03",
    end: "2025-03",
    points: ["Applied AI-driven solutions to sustainability problems in a 7-day intensive program and took part in the Sust-AI-nability Challenge 2025."],
    tags: ["AI for Good"],
  },
  {
    kind: "leadership",
    title: "Web Team Member",
    org: "Google Developer Student Clubs, SAKEC",
    place: "Mumbai, India",
    start: "2024-08",
    end: "2025-05",
    points: ["Built and maintained web experiences for the campus developer community."],
    tags: ["Web", "Community"],
  },
  {
    kind: "work",
    title: "Finance & Marketing Intern",
    org: "FocusWealth",
    place: "Remote",
    start: "2025-01",
    end: "2025-02",
    points: ["Built brand awareness and financial literacy for partner clients through social media and client communication."],
    tags: ["Communication"],
  },
  {
    kind: "education",
    title: "B.E. in Artificial Intelligence & Data Science",
    org: "Shah & Anchor Kutchhi Engineering College (University of Mumbai)",
    place: "Mumbai, India",
    start: "2022-01",
    end: "2026-05",
    points: ["CGPA 9.68 / 10.", "Co-inventor on a filed patent for a personalized, adaptive AI tutoring system."],
    tags: ["CGPA 9.68"],
  },
];
