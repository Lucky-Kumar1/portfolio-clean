"use client";

import { useRef, useState, type FormEvent } from "react";
import { Loader2, Send } from "lucide-react";
import { personal } from "@/data/personal";

/**
 * Static-site contact form (works on GitHub Pages, no server needed).
 *  - If NEXT_PUBLIC_FORM_ENDPOINT is set (e.g. a Formspree URL), the message is POSTed there.
 *  - Otherwise it opens the visitor's email app with a pre-filled message to personal.email.
 */
const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

type Field = "name" | "email" | "subject" | "message";
type Errors = Partial<Record<Field, string>>;
type Status =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success"; message: string }
  | { state: "error"; message: string; fields?: Errors };

const FIELDS: { name: Field; label: string; type: string; autoComplete: string; placeholder: string }[] = [
  { name: "name", label: "Name", type: "text", autoComplete: "name", placeholder: "Your name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email", placeholder: "you@example.com" },
  { name: "subject", label: "Subject", type: "text", autoComplete: "off", placeholder: "What's this about?" },
];

function validate(d: Record<Field, string>): Errors {
  const e: Errors = {};
  if (d.name.trim().length < 2) e.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim())) e.email = "Please enter a valid email address.";
  if (d.subject.trim().length < 3) e.subject = "Please add a short subject.";
  if (d.message.trim().length < 10) e.message = "Please write at least 10 characters.";
  return e;
}

export default function ContactForm() {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const formRef = useRef<HTMLFormElement>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status.state === "submitting") return;
    const raw = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const data = { name: raw.name ?? "", email: raw.email ?? "", subject: raw.subject ?? "", message: raw.message ?? "" };

    const errors = validate(data);
    if (Object.keys(errors).length) {
      setStatus({ state: "error", message: "Please fix the highlighted fields.", fields: errors });
      return;
    }
    // Honeypot: bots fill the hidden field. Pretend success.
    if (raw.website) {
      formRef.current?.reset();
      setStatus({ state: "success", message: "Thanks! Your message has been sent." });
      return;
    }

    if (!ENDPOINT) {
      const body = `${data.message}\n\n— ${data.name} (${data.email})`;
      window.location.href =
        `mailto:${personal.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`;
      setStatus({ state: "success", message: "Opening your email app with the message ready to send." });
      return;
    }

    setStatus({ state: "submitting" });
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        formRef.current?.reset();
        setStatus({ state: "success", message: "Thanks! Your message has been sent. I'll get back to you soon." });
      } else {
        setStatus({ state: "error", message: "Your message couldn't be sent. Please email me directly." });
      }
    } catch {
      setStatus({ state: "error", message: "Network error. Check your connection and try again." });
    }
  }

  const fieldErrors = status.state === "error" ? status.fields : undefined;
  const busy = status.state === "submitting";

  return (
    <form ref={formRef} className="contact-form" onSubmit={onSubmit} noValidate aria-label="Contact form">
      {FIELDS.map((f) => (
        <div className="field" key={f.name}>
          <label htmlFor={`cf-${f.name}`}>{f.label}</label>
          <input
            id={`cf-${f.name}`} name={f.name} type={f.type} autoComplete={f.autoComplete}
            placeholder={f.placeholder} required maxLength={120}
            aria-invalid={fieldErrors?.[f.name] ? true : undefined}
            aria-describedby={fieldErrors?.[f.name] ? `cf-${f.name}-err` : undefined}
          />
          {fieldErrors?.[f.name] && <span className="field-error" id={`cf-${f.name}-err`}>{fieldErrors[f.name]}</span>}
        </div>
      ))}
      <div className="field">
        <label htmlFor="cf-message">Message</label>
        <textarea
          id="cf-message" name="message" placeholder="Tell me a little about what you have in mind…"
          required maxLength={4000}
          aria-invalid={fieldErrors?.message ? true : undefined}
          aria-describedby={fieldErrors?.message ? "cf-message-err" : undefined}
        />
        {fieldErrors?.message && <span className="field-error" id="cf-message-err">{fieldErrors.message}</span>}
      </div>

      <div className="sr-only-hp" aria-hidden="true">
        <label htmlFor="cf-website">Leave this field empty</label>
        <input id="cf-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <button type="submit" className="btn btn-primary" disabled={busy} style={{ justifySelf: "start" }}>
        {busy ? <><Loader2 size={14} className="spin" aria-hidden="true" /> Sending…</> : <>Send message <Send size={14} aria-hidden="true" /></>}
      </button>

      <div aria-live="polite" role="status">
        {status.state === "success" && <p className="form-status ok" style={{ margin: 0 }}>{status.message}</p>}
        {status.state === "error" && <p className="form-status err" style={{ margin: 0 }}>{status.message}</p>}
      </div>
    </form>
  );
}
