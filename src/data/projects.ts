import type { Project } from "@/types";

/**
 * Add, remove, or reorder projects here. The grid updates automatically.
 *
 * - `github` and `liveDemo` are optional. Links that are not set are hidden (no fake URLs).
 * - `screenshot` is optional. Put images in /public/projects and reference them like "/projects/optimerz.png".
 *   Without one, a styled preview panel is shown instead.
 * - `problem` / `solution` are optional. Hidden when omitted.
 */
export const projects: Project[] = [
  {
    id: "optimerz",
    title: "optiMerz",
    description:
      "An AI-powered luxury e-commerce platform with personalized product recommendations and an intelligent AI chatbot shopping assistant.",
    technologies: ["React", "Node.js", "MongoDB", "AI"],
    accent: "purple",
  },
  {
    id: "pitchonez",
    title: "PitchOneZ",
    description:
      "An AI-powered startup idea generator that uses generative AI to help people explore, shape, and develop business concepts.",
    technologies: ["React", "Express", "Gemini API"],
    accent: "cyan",
  },
  {
    id: "data-warehouse-api",
    title: "Data Warehouse Admin Panel",
    description:
      "A RESTful API backend for a data warehouse admin panel, with 15+ endpoints across Customers, Products, Sales, ETL, and Quality Check modules, built with the MVC pattern.",
    problem:
      "Running and monitoring a data warehouse's ETL processes and data quality by hand is slow and error-prone.",
    solution:
      "An Express.js API with SQL Server connection pooling, parameterized queries, and transactions. It triggers Bronze and Silver stored procedures on demand with status and duration tracking, and runs 10 automated data quality checks (duplicate keys, nulls, date ordering, referential integrity).",
    technologies: ["Node.js", "Express.js", "SQL Server", "REST API"],
    screenshot: "/projects/data-warehouse-api.png",
    accent: "cyan",
  },
  {
    id: "linux-sysadmin",
    title: "Linux System Administration Practice",
    description:
      "A hands-on Ubuntu server project covering user and sudo management, SSH remote access, a UFW firewall, and deploying a Node.js app entirely from the command line.",
    problem:
      "I wanted real practice managing, securing, and monitoring a server without any GUI tools.",
    solution:
      "I configured OpenSSH and custom UFW rules, deployed a Node.js and Express app on a local Ubuntu server, and automated health logging (disk, memory, uptime) with cron jobs and a Bash monitoring script, all versioned with Git.",
    technologies: ["Ubuntu Linux", "Bash", "Cron", "UFW", "Git"],
    screenshot: "/projects/linux-admin.png",
    accent: "lime",
  },
  {
    id: "health-monitor",
    title: "System Health Monitor Dashboard",
    description:
      "A Python tool that collects real-time CPU, RAM, and disk metrics and generates a live HTML dashboard with progress bars.",
    problem:
      "System health is hard to see at a glance without monitoring tools.",
    solution:
      "A script using psutil produces a dynamic HTML dashboard, refreshed every 5 minutes by a cron job on Ubuntu.",
    technologies: ["Python", "psutil", "HTML", "Cron", "Linux"],
    screenshot: "/projects/health-monitor.png",
    accent: "purple",
  },
  {
    id: "ai-anomaly-detector",
    title: "AI Log & Metrics Anomaly Detector",
    description:
      "Planned: extending my System Health Monitor with a simple machine learning model that flags unusual CPU, memory, and disk behavior.",
    technologies: ["Python", "Machine Learning", "psutil"],
    accent: "pink",
    status: "in-progress",
  },
  {
    id: "ai-ml-projects",
    title: "AI/ML Projects",
    description:
      "A growing collection of experiments and applications involving artificial intelligence, machine learning, and neural networks.",
    technologies: ["Python", "Machine Learning", "AI"],
    github: "https://github.com/Lucky-Kumar1?tab=repositories",
    accent: "lime",
  },
  {
    id: "web-projects",
    title: "Web Development Projects",
    description:
      "A collection of frontend and full-stack applications focused on responsive interfaces and useful web experiences.",
    technologies: ["JavaScript", "React", "Full Stack"],
    github: "https://github.com/Lucky-Kumar1?tab=repositories",
    accent: "pink",
  },
];
