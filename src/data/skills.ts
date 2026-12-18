import type { SkillCategory } from "@/types";

/**
 * Edit categories and skills freely. `icon` keys come from src/components/ui/Icon.tsx.
 * Skills are listed without percentages on purpose.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    symbol: "⌘",
    skills: [
      { name: "Python", icon: "code" },
      { name: "Machine Learning", icon: "cpu" },
      { name: "Neural Networks", icon: "network" },
      { name: "Generative AI", icon: "sparkles" },
      { name: "LLMs", icon: "bot" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    symbol: "◈",
    skills: [
      { name: "HTML", icon: "globe" },
      { name: "CSS", icon: "palette" },
      { name: "JavaScript", icon: "braces" },
      { name: "React", icon: "atom" },
      { name: "Tailwind CSS", icon: "wind" },
    ],
  },
  {
    id: "backend",
    title: "Backend & Languages",
    symbol: "⌥",
    skills: [
      { name: "Node.js", icon: "server" },
      { name: "Express.js", icon: "server" },
      { name: "MongoDB", icon: "database" },
      { name: "SQL", icon: "database" },
      { name: "SQL Server (SSMS)", icon: "database" },
      { name: "REST APIs", icon: "route" },
      { name: "C++", icon: "code" },
    ],
  },
  {
    id: "tools",
    title: "Tools",
    symbol: "⧉",
    skills: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "git" },
      { name: "Docker", icon: "container" },
      { name: "Linux", icon: "terminal" },
      { name: "VS Code", icon: "file-code" },
      { name: "npm", icon: "terminal" },
      { name: "Postman", icon: "route" },
      { name: "Bash (basic)", icon: "terminal" },
    ],
  },
];
