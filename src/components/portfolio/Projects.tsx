import { ArrowUpRight, Github, Sparkles } from "lucide-react";
import { Section, Reveal } from "./Section";
import { projects } from "@/data/portfolio";

export function Projects() {
  const featured = projects.find((p) => p.featured)!;
  const rest = projects.filter((p) => !p.featured);
  const hasLiveDemo = Boolean(featured.demo && featured.demo !== "#");

  return (
    <Section
      id="projects"
      eyebrow="Featured Projects"
      title="Things I've designed and built"
      description="Each project started as a problem worth solving, then became an exercise in shipping it properly."
    >
      <Reveal>
        <article className="glass overflow-hidden rounded-3xl">
          <div className="grid gap-8 p-7 sm:p-10 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 font-mono text-xs text-accent">
                <Sparkles className="size-3.5" /> Featured
              </span>
              <h3 className="mt-5 text-2xl font-bold sm:text-3xl">{featured.name}</h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {featured.summary}
              </p>
              <ul className="mt-6 space-y-3">
                {featured.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-sm text-foreground/85">
                    <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                    {h}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={featured.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
                >
                  <Github className="size-4" /> Source code
                </a>
                {hasLiveDemo && (
                  <a
                    href={featured.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-secondary"
                  >
                    Live demo <ArrowUpRight className="size-4" />
                  </a>
                )}
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-secondary/40 p-6">
              <p className="font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
                Stack
              </p>
              <ul className="mt-4 space-y-2">
                {featured.stack.map((s) => (
                  <li
                    key={s}
                    className="flex items-center justify-between rounded-lg border border-border px-3 py-2 text-sm"
                  >
                    {s}
                    <span aria-hidden className="size-1.5 rounded-full bg-primary" />
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
                A Next.js frontend, FastAPI backend, and PostgreSQL/PostGIS data layer power mapped
                heritage discovery, documentation, and community reporting.
              </p>
            </div>
          </div>
        </article>
      </Reveal>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {rest.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.08} className="h-full">
            <article className="glass flex h-full flex-col rounded-2xl p-7">
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
                <h3 className="min-w-0 text-lg font-semibold">{p.name}</h3>
                <a
                  href={p.repo}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${p.name} repository`}
                  className="shrink-0 rounded-lg border border-border p-2 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Github className="size-4" />
                </a>
              </div>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {p.summary}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <li
                    key={s}
                    className="rounded-lg border border-border bg-secondary/50 px-2.5 py-1 text-xs"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
