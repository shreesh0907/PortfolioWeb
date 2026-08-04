import { useState, type FormEvent } from "react";
import { Github, Linkedin, Mail, MapPin, Send } from "lucide-react";
import { Section, Reveal } from "./Section";
import { profile } from "@/data/portfolio";

export function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") ?? "");
    const email = String(form.get("email") ?? "");
    const message = String(form.get("message") ?? "");
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      `Portfolio enquiry from ${name}`,
    )}&body=${body}`;
    setSent(true);
  };

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's build something together"
      description="Internships, collaborations, or just a good technical conversation — my inbox is open."
    >
      <div className="grid gap-5 lg:grid-cols-[1fr_1.2fr]">
        <Reveal className="glass rounded-2xl p-7">
          <ul className="space-y-5">
            <li className="flex items-center gap-3">
              <Mail className="size-5 shrink-0 text-accent" />
              <a
                href={`mailto:${profile.email}`}
                className="min-w-0 truncate text-sm transition-colors hover:text-accent"
              >
                {profile.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <MapPin className="size-5 shrink-0 text-accent" />
              <span className="text-sm text-muted-foreground">{profile.location}</span>
            </li>
            <li className="flex items-center gap-3">
              <Github className="size-5 shrink-0 text-accent" />
              <a
                href={`https://github.com/${profile.github}`}
                target="_blank"
                rel="noreferrer"
                className="text-sm transition-colors hover:text-accent"
              >
                github.com/{profile.github}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Linkedin className="size-5 shrink-0 text-accent" />
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-sm transition-colors hover:text-accent"
              >
                LinkedIn profile
              </a>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.08}>
          <form onSubmit={onSubmit} className="glass rounded-2xl p-7">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="text-xs text-muted-foreground">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  className="mt-2 w-full rounded-xl border border-input bg-secondary/40 px-4 py-3 text-sm outline-none focus:border-ring"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="text-xs text-muted-foreground">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="mt-2 w-full rounded-xl border border-input bg-secondary/40 px-4 py-3 text-sm outline-none focus:border-ring"
                  placeholder="you@example.com"
                />
              </div>
            </div>
            <div className="mt-4">
              <label htmlFor="message" className="text-xs text-muted-foreground">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                className="mt-2 w-full resize-none rounded-xl border border-input bg-secondary/40 px-4 py-3 text-sm outline-none focus:border-ring"
                placeholder="Tell me about the opportunity or idea…"
              />
            </div>
            <button
              type="submit"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
            >
              <Send className="size-4" />
              Send message
            </button>
            <p aria-live="polite" className="mt-3 text-xs text-muted-foreground">
              {sent ? "Opening your email client — thanks for reaching out!" : "\u00A0"}
            </p>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-4 px-5 sm:px-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
        <p className="min-w-0 text-sm text-muted-foreground">
          © {new Date().getFullYear()} {profile.name}. Built with React, Tailwind CSS and Motion.
        </p>
        <div className="flex items-center gap-4">
          <a
            href={`https://github.com/${profile.github}`}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            <Github className="size-5" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            <Linkedin className="size-5" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            <Mail className="size-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
