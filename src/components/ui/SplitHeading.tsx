import type { ElementType } from "react";

interface SplitHeadingProps {
  lines: readonly string[];
  as?: ElementType;
  className?: string;
}

/**
 * Renders a heading whose words are wrapped for the GSAP word-reveal
 * (see ScrollEffects). Text stays fully readable without JavaScript.
 */
export default function SplitHeading({ lines, as: Tag = "h2", className }: SplitHeadingProps) {
  return (
    <Tag className={className} data-split>
      {lines.map((line, i) => (
        <span key={i}>
          {line.split(" ").map((word, j) => (
            <span key={j}>
              <span className="word"><span className="word-inner">{word}</span></span>{" "}
            </span>
          ))}
          {i < lines.length - 1 && <br />}
        </span>
      ))}
    </Tag>
  );
}
