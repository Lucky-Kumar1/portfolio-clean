import { personal } from "@/data/personal";
import SectionHead from "@/components/ui/SectionHead";

export default function Interests() {
  return (
    <section className="section" id="interests" aria-label="AI and learning interests">
      <div className="wrap">
        <SectionHead
          eyebrow="05 / Learning interests"
          title={["Always curious,", "always learning."]}
          description="The areas of AI and software I'm most excited to explore next."
        />
        <div className="skills-grid" data-stagger>
          {personal.interests.map((it) => (
            <article className="skill-card" key={it.title} data-stagger-item>
              <div className="symbol" aria-hidden="true">{it.symbol}</div>
              <h3>{it.title}</h3>
              <p>{it.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
