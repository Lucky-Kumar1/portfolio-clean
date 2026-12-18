import type { TimelineEntry } from "@/types";
import { personal } from "@/data/personal";

/**
 * Education, internships, experience, certifications and achievements.
 * To add an entry, copy one object, give it a unique `id`, and pick a `type`:
 *   "education" | "internship" | "experience" | "certification" | "achievement"
 * Entries render in the order listed. Only add things that are true.
 *
 * Example (uncomment & edit):
 * {
 *   id: "cert-example",
 *   type: "certification",
 *   title: "Certificate name",
 *   organization: "Issuing organization",
 *   period: "2025",
 * },
 */
export const timeline: TimelineEntry[] = [
  {
    id: "degree",
    type: "education",
    title: personal.degree,
    organization: personal.university,
    period: "SEPT 2024 — PRESENT",
    description:
      "Building a foundation in computer science, programming, algorithms, and software engineering.",
  },
  {
    id: "techvince-internship",
    type: "internship",
    title: "Web Development Intern",
    organization: "Techvince",
    period: "APR 2025 — SEP 2025",
    description:
      "Worked on MERN stack web development, building features across the React frontend and the Node.js and Express.js backend while gaining hands-on experience with real-world development workflows.",
  },
  {
    id: "aptech-ism",
    type: "education",
    title: "Information Systems Management",
    organization: "Aptech",
    period: "NOV 2023 — APR 2024",
    description:
      "Studied the fundamentals of information systems and programming.",
  },
  {
    id: "exploring-ai",
    type: "experience",
    title: "Exploring Artificial Intelligence",
    period: "ONGOING",
    description:
      "Learning and experimenting with AI, machine learning, neural networks, and intelligent applications.",
  },
];
