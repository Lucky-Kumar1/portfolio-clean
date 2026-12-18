import SplitHeading from "@/components/ui/SplitHeading";

interface SectionHeadProps {
  eyebrow: string;
  title: readonly string[];
  description: string;
}

export default function SectionHead({ eyebrow, title, description }: SectionHeadProps) {
  return (
    <div className="section-head">
      <div>
        <div className="eyebrow" data-reveal>{eyebrow}</div>
        <SplitHeading lines={title} />
      </div>
      <p data-reveal>{description}</p>
    </div>
  );
}
