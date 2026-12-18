"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import type { Project, ProjectAccent } from "@/types";
import { asset } from "@/lib/paths";

const ART: Record<ProjectAccent, string> = {
  purple: "art-purple", cyan: "art-cyan", lime: "art-lime", pink: "art-pink",
};
const MOCK: Record<ProjectAccent, string> = {
  purple: "", cyan: "mock-cyan", lime: "mock-lime", pink: "mock-pink",
};

interface ProjectCardProps {
  project: Project;
  index: number;
  /** Server-verified: the screenshot file exists in /public. */
  screenshotSrc: string | null;
}

export default function ProjectCard({ project, index, screenshotSrc }: ProjectCardProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const hasCase = Boolean(project.problem || project.solution);
  const hasLinks = Boolean(project.github || project.liveDemo);

  return (
    <article className="project" data-stagger-item>
      <div className={`project-art ${ART[project.accent]}`}>
        <div className="art-reveal" data-img-reveal>
          <div className="art-reveal" data-img-inner>
            {screenshotSrc ? (
              <div className="art-shot">
                <Image
                  src={asset(screenshotSrc)}
                  alt={`${project.title} screenshot`}
                  fill
                  sizes="(max-width: 680px) 100vw, 580px"
                />
              </div>
            ) : (
              <div className="art-window" aria-hidden="true">
                <div className="window-dots"><i /><i /><i /></div>
                <div className={`mock-lines ${MOCK[project.accent]}`} />
                <div className="mock-lines small" />
                <div className="mock-grid"><span /><span /><span /></div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="project-info">
        <div className="project-top">
          <h3>{project.title}</h3>
          <div className="flex items-center gap-2">
            {project.status === "in-progress" && <span className="tag">In progress</span>}
            <span className="project-index">PROJECT / {String(index + 1).padStart(2, "0")}</span>
          </div>
        </div>
        <p>{project.description}</p>

        {hasCase && (
          <>
            <button
              type="button"
              className="case-toggle"
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? "Hide details" : "Problem & solution"} <ChevronDown size={12} aria-hidden="true" />
            </button>
            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  id={panelId}
                  className="case-body"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
                >
                  <div className="case-inner">
                    {project.problem && <div><h4>Problem</h4><p>{project.problem}</p></div>}
                    {project.solution && <div><h4>Solution</h4><p>{project.solution}</p></div>}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </>
        )}

        <div className="project-bottom">
          <div className="project-tags" aria-label="Technologies">
            {project.technologies.map((t) => <span key={t}>{t}</span>)}
          </div>
          {hasLinks && (
            <div className="project-links">
              {project.github && (
                <a href={project.github} target="_blank" rel="noreferrer noopener" aria-label={`${project.title} on GitHub`}>
                  GitHub <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              )}
              {project.liveDemo && (
                <a href={project.liveDemo} target="_blank" rel="noreferrer noopener" aria-label={`${project.title} live demo`}>
                  Live demo <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
