export interface Interest {
  title: string;
  description: string;
  /** Decorative glyph shown on the card. */
  symbol: string;
}

export interface PersonalInfo {
  name: string;
  /** Short brand mark used in the "CS" about panel. */
  monogram: string;
  /** Professional headline (used in metadata + OG image). */
  title: string;
  /** Titles that rotate in the hero. */
  rotatingTitles: string[];
  statusText: string;
  heroEyebrow: string;
  /** Three-line hero headline. The middle line gets the gradient. */
  heroHeadline: [string, string, string];
  intro: string;
  siteDescription: string;

  aboutHeading: [string, string];
  aboutIntro: string;
  aboutSubheading: string;
  aboutParagraphs: string[];
  focusTags: string[];

  email: string;
  github: string;
  linkedin: string;

  /** Path inside /public. */
  profileImage: string;
  /** Path inside /public. Replace the file to update your resume. */
  resumePath: string;
  /** File name the browser saves the PDF as. */
  resumeFilename: string;

  university: string;
  degree: string;

  interests: Interest[];
}

export type ProjectAccent = "purple" | "cyan" | "lime" | "pink";

export interface Project {
  id: string;
  title: string;
  description: string;
  /** Optional. Hidden when omitted. */
  problem?: string;
  /** Optional. Hidden when omitted. */
  solution?: string;
  technologies: string[];
  /** Path inside /public (e.g. "/projects/optimerz.png"). When omitted, a styled preview panel is shown. */
  screenshot?: string;
  /** Hidden when omitted. */
  github?: string;
  /** Hidden when omitted. */
  liveDemo?: string;
  accent: ProjectAccent;
  /** Optional status badge (e.g. "in-progress"). */
  status?: "in-progress";
}

export interface Skill {
  name: string;
  /** Key from the icon registry in src/components/ui/Icon.tsx */
  icon?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  /** Decorative glyph shown on the card. */
  symbol: string;
  skills: Skill[];
}

export type TimelineType =
  | "education"
  | "internship"
  | "experience"
  | "certification"
  | "achievement";

export interface TimelineEntry {
  id: string;
  type: TimelineType;
  title: string;
  organization?: string;
  /** Free text, e.g. "2022 — PRESENT". */
  period: string;
  description?: string;
}
