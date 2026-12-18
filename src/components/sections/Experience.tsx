import { timeline } from "@/data/experience";
import SectionHead from "@/components/ui/SectionHead";
import type { TimelineType } from "@/types";

const LABEL: Record<TimelineType, string> = {
  education: "Education",
  internship: "Internship",
  experience: "Experience",
  certification: "Certification",
  achievement: "Achievement",
};

export default function Experience() {
  return (
    <section className="section" id="journey" aria-label="Education and experience">
      <div className="wrap">
        <SectionHead
          eyebrow="04 / The journey"
          title={["Learning by", "doing."]}
          description="Education and experience that are shaping the way I think, build, and approach problems."
        />
        <div className="journey" data-timeline>
          <div className="timeline-track" aria-hidden="true"><div className="timeline-line" data-timeline-line /></div>
          <ol style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {timeline.map((e) => (
            <li className="journey-item" key={e.id} data-timeline-item>
              <div className="journey-date">{e.period}</div>
              <div className="timeline-dot" aria-hidden="true" />
              <div>
                <h3>{e.title}</h3>
                <p>
                  {e.organization && <span className="journey-org">{e.organization}</span>}
                  {e.organization && e.description && " · "}
                  {e.description}
                </p>
                <span className="tag journey-type">{LABEL[e.type]}</span>
              </div>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
