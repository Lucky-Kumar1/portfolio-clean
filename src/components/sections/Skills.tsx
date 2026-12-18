import { skillCategories } from "@/data/skills";
import SectionHead from "@/components/ui/SectionHead";
import Icon from "@/components/ui/Icon";

export default function Skills() {
  return (
    <section className="section" id="skills" aria-label="Skills and technologies">
      <div className="wrap">
        <SectionHead
          eyebrow="02 / My toolkit"
          title={["Tools I learn with", "& build with."]}
          description="A growing set of technologies I use, explore, and continue to strengthen. This is a snapshot, not a limit."
        />
        <div className="skills-grid" data-stagger>
          {skillCategories.map((cat) => (
            <article className="skill-card" key={cat.id} data-stagger-item>
              <div className="symbol" aria-hidden="true">{cat.symbol}</div>
              <h3>{cat.title}</h3>
              <ul className="skill-list">
                {cat.skills.map((s) => (
                  <li key={s.name}><Icon name={s.icon} size={13} />{s.name}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
