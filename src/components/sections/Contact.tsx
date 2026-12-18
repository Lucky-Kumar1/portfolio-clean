import { ArrowDown } from "lucide-react";
import { personal } from "@/data/personal";
import { handleFromUrl } from "@/lib/utils";
import { asset } from "@/lib/paths";
import Button from "@/components/ui/Button";
import SplitHeading from "@/components/ui/SplitHeading";
import CopyEmailButton from "@/components/ui/CopyEmailButton";
import Magnetic from "@/components/animations/Magnetic";
import ContactForm from "@/components/sections/ContactForm";

export default function Contact() {
  return (
    <section className="section" id="contact" aria-label="Contact">
      <div className="wrap">
        <div className="contact-panel" data-reveal>
          <div>
            <div className="eyebrow">06 / Let&apos;s connect</div>
            <SplitHeading lines={["Have an idea?", "Let's talk."]} />
            <p className="contact-copy">
              I&apos;m always interested in learning from others, discussing ideas, and exploring
              opportunities to build something meaningful together.
            </p>
            <div className="actions">
              <Magnetic>
                <Button href={asset(personal.resumePath)} download={personal.resumeFilename}>
                  Download resume <ArrowDown size={14} aria-hidden="true" />
                </Button>
              </Magnetic>
            </div>

            <div className="contact-links">
              <div className="contact-link">
                <a href={`mailto:${personal.email}`}><span>Email</span><span>{personal.email} ↗</span></a>
                <CopyEmailButton email={personal.email} />
              </div>
              <div className="contact-link">
                <a href={personal.github} target="_blank" rel="noreferrer noopener">
                  <span>GitHub</span><span>{handleFromUrl(personal.github)} ↗</span>
                </a>
              </div>
              <div className="contact-link">
                <a href={personal.linkedin} target="_blank" rel="noreferrer noopener">
                  <span>LinkedIn</span><span>Connect with me ↗</span>
                </a>
              </div>
            </div>
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}
