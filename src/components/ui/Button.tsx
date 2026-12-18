import type { ReactNode } from "react";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  /** When set, the browser downloads the file with this name. */
  download?: string;
  external?: boolean;
  className?: string;
}

/** Link styled as a button. Works in server and client components. */
export default function Button({
  href, children, variant = "primary", download, external, className = "",
}: ButtonProps) {
  const external_ = external ?? /^https?:/.test(href);
  return (
    <a
      href={href}
      className={`btn ${variant === "primary" ? "btn-primary" : "btn-secondary"} ${className}`}
      {...(download ? { download } : {})}
      {...(external_ ? { target: "_blank", rel: "noreferrer noopener" } : {})}
    >
      {children}
    </a>
  );
}
