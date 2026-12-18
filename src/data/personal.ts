import type { PersonalInfo } from "@/types";
import { slugify } from "@/lib/utils";

/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT THIS FILE to change your personal information everywhere.
 * ─────────────────────────────────────────────────────────────
 */

const name = "Lucky Kumar";

export const personal: PersonalInfo = {
  name,
  monogram: "CS",
  title: "Computer Science Student & Aspiring AI/ML Developer",
  rotatingTitles: [
    "Computer Science Student",
    "Aspiring AI/ML Developer",
    "Software Developer",
    "Lifelong Learner",
  ],
  statusText: "Open to learning & opportunities",
  heroEyebrow: "Computer Science student / Developer",
  heroHeadline: ["Curious mind.", "Intelligent ideas.", "Real impact."],
  intro:
    "I'm a Computer Science student exploring the world of Artificial Intelligence and building thoughtful digital experiences through code. I enjoy turning complex ideas into useful things.",
  siteDescription:
    "Personal portfolio of a Computer Science student exploring AI and machine learning, and building real-world software projects.",

  aboutHeading: ["Building curiosity", "into capability."],
  aboutIntro:
    "A little context about who I am, what I care about, and the direction I'm growing in.",
  aboutSubheading: "I'm a student, a builder, and a lifelong learner.",
  aboutParagraphs: [
    "I'm currently studying Computer Science and developing my skills across software development and emerging technologies. Lately, much of my curiosity has been drawn toward Artificial Intelligence, Machine Learning, neural networks, and the ways intelligent systems can solve meaningful problems.",
    "I enjoy learning by building: experimenting with ideas, creating projects, understanding how things work behind the scenes, and improving with every iteration. I'm always open to connecting with people who love technology and creating things. Alongside AI, I enjoy working with Linux, automation, and DevOps practices.",
  ],
  focusTags: [
    "Artificial Intelligence",
    "Machine Learning",
    "Neural Networks",
    "Generative AI",
    "Full-Stack Development",
  ],

  email: "luckuvankwani@gmail.com",
  github: "https://github.com/Lucky-Kumar1",
  linkedin: "https://www.linkedin.com/in/lucky-kumar-0b0ab332a/",

  // Drop your photo at public/images/profile.jpg (or change this path).
  profileImage: "/images/profile.jpg",
  // Replace public/resume.pdf with your own PDF. The filename below is what visitors download.
  resumePath: "/resume.pdf",
  resumeFilename: `${slugify(name)}-resume.pdf`,

  university: "Muhammad Ali Jinnah University",
  degree: "BS in Computer Science",

  interests: [
    {
      symbol: "∇",
      title: "Machine Learning & Neural Networks",
      description:
        "Understanding how models learn from data, and how to train, evaluate, and improve them.",
    },
    {
      symbol: "✳",
      title: "Generative AI & LLMs",
      description:
        "Exploring how large language models can power useful tools such as chatbots and idea generators.",
    },
    {
      symbol: "◈",
      title: "AI-Powered Products",
      description:
        "Combining AI with full-stack development to build experiences people can actually use.",
    },
    {
      symbol: "↻",
      title: "Learning in Public",
      description:
        "Building small experiments, iterating, and sharing what I learn along the way.",
    },
  ],
};
