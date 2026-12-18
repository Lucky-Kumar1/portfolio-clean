"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import { personal } from "@/data/personal";
import { handleFromUrl } from "@/lib/utils";
import { asset } from "@/lib/paths";
import Button from "@/components/ui/Button";
import Magnetic from "@/components/animations/Magnetic";
import ParticleField from "@/components/animations/ParticleField";

const EASE = [0.2, 0.7, 0.2, 1] as const;

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11, delayChildren: 0.1 } },
};
const rise: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};
const lineIn: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 1, ease: EASE } },
};

function RotatingTitle({ titles }: { titles: string[] }) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (titles.length < 2) return;
    const id = setInterval(() => setI((n) => (n + 1) % titles.length), 2600);
    return () => clearInterval(id);
  }, [titles.length]);

  return (
    <div className="role-line" aria-label={`Roles: ${titles.join(", ")}`}>
      <span className="prompt" aria-hidden="true">&gt;</span>
      <span aria-hidden="true">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={titles[i]}
            className="role-word inline-block"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10, filter: "blur(4px)" }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10, filter: "blur(4px)" }}
            transition={{ duration: 0.35 }}
          >
            {titles[i]}
          </motion.span>
        </AnimatePresence>
      </span>
      <span className="caret" aria-hidden="true" />
    </div>
  );
}

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const frame = useRef(0);

  // Mouse-responsive background: write CSS variables, no React re-render.
  useEffect(() => {
    const el = heroRef.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", String((e.clientX - r.left) / r.width));
        el.style.setProperty("--my", String((e.clientY - r.top) / r.height));
      });
    };
    const onLeave = () => { el.style.setProperty("--mx", "0.5"); el.style.setProperty("--my", "0.5"); };
    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame.current);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const [l1, l2, l3] = personal.heroHeadline;

  return (
    <section className="hero" id="home" ref={heroRef} aria-labelledby="hero-title">
      <div className="hero-glow" aria-hidden="true" />
      <ParticleField />

      <div className="wrap hero-grid">
        <motion.div className="hero-content" data-hero-fade variants={container} initial="hidden" animate="show">
          <motion.div className="status" variants={rise}>
            <i aria-hidden="true" /> {personal.statusText}
          </motion.div>
          <motion.div className="eyebrow" variants={rise}>
            Hi, I&apos;m {personal.name}
          </motion.div>

          <h1 className="hero-title" id="hero-title">
            <span className="line-mask"><motion.span className="block" variants={lineIn}>{l1}</motion.span></span>
            <span className="line-mask">
              <motion.span className="block" variants={lineIn}><span className="gradient">{l2}</span></motion.span>
            </span>
            <span className="line-mask"><motion.span className="block" variants={lineIn}>{l3}</motion.span></span>
          </h1>

          <motion.div variants={rise}><RotatingTitle titles={personal.rotatingTitles} /></motion.div>
          <motion.p className="hero-copy" variants={rise}>{personal.intro}</motion.p>

          <motion.div className="actions" variants={rise}>
            <Magnetic>
              <Button href="#projects">View projects <ArrowDown size={14} aria-hidden="true" /></Button>
            </Magnetic>
            <Magnetic>
              <Button href={asset(personal.resumePath)} variant="secondary" download={personal.resumeFilename}>
                Download resume <Download size={14} aria-hidden="true" />
              </Button>
            </Magnetic>
          </motion.div>

          <motion.div className="social-row" variants={rise}>
            <a href={personal.github} target="_blank" rel="noreferrer noopener" aria-label={`GitHub ${handleFromUrl(personal.github)}`}>GitHub ↗</a>
            <a href={personal.linkedin} target="_blank" rel="noreferrer noopener" aria-label="LinkedIn profile">LinkedIn ↗</a>
            <a href={`mailto:${personal.email}`}>Email ↗</a>
          </motion.div>
        </motion.div>

        <motion.div
          className="visual"
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.35, ease: EASE }}
        >
          <div className="vis-layer vis-l1">
            <div className="orbital"><span className="orbit-dot" /></div>
            <div className="core" />
          </div>
          <div className="vis-layer vis-l2">
            <div className="float-card float-one"><span className="eyebrow">Current focus</span><b>Artificial Intelligence</b></div>
            <div className="float-card float-two"><span className="eyebrow">Building with</span><b>Code &amp; curiosity</b></div>
            <div className="float-card float-three">✳ Always learning</div>
            <span className="glyph" style={{ top: "18%", left: "14%", animationDelay: "-1s" }}>∇</span>
            <span className="glyph" style={{ top: "70%", right: "20%", animationDelay: "-3s" }}>θ</span>
            <span className="glyph" style={{ top: "12%", right: "34%", animationDelay: "-2s" }}>∑</span>
            <span className="glyph" style={{ bottom: "14%", left: "36%", animationDelay: "-4s" }}>λ</span>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className="scroll-note"
        aria-label="Scroll to the About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
      >
        <span className="scroll-line" /> Scroll to explore <span className="scroll-line" />
      </motion.a>
    </section>
  );
}
