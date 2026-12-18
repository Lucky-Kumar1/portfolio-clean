import { personal } from "@/data/personal";
import { publicFileExists } from "@/lib/assets";
import SectionHead from "@/components/ui/SectionHead";
import AboutPortrait from "@/components/sections/AboutPortrait";

export default function About() {
  const photoSrc = publicFileExists(personal.profileImage) ? personal.profileImage : null;
  return (
    <section className="section" id="about" aria-label="About me">
      <div className="wrap">
        <SectionHead eyebrow="01 / A little about me" title={personal.aboutHeading} description={personal.aboutIntro} />
        <div className="about-grid">
          <div data-reveal><AboutPortrait photoSrc={photoSrc} /></div>
          <div className="about-copy" data-stagger>
            <h3 data-stagger-item>{personal.aboutSubheading}</h3>
            {personal.aboutParagraphs.map((p, i) => <p key={i} data-stagger-item>{p}</p>)}
            <div className="eyebrow" style={{ marginTop: 25 }} data-stagger-item>Currently exploring</div>
            <div className="focus-list" data-stagger-item>
              {personal.focusTags.map((t) => <span className="tag" key={t}>{t}</span>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
