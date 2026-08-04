import { Section, Reveal } from "./Section";
import { skillGroups, journey, education, achievements, certifications } from "@/data/portfolio";
import { Award, BadgeCheck, BrainCircuit, Code2, GraduationCap, Layers } from "lucide-react";

export function About() {
  const stats = [
    { label: "DSA problems", value: "100+" },
    { label: "Projects shipped", value: "5" },
    { label: "Core stack", value: "MERN" },
    { label: "Graduating", value: "2029" },
  ];

  return (
    <Section
      id="about"
      eyebrow="About"
      title="A student engineer who ships"
      description="I study Software Engineering at SRM Institute of Science and Technology, where I split my time between building full-stack products, studying artificial intelligence, and sharpening data structures and algorithms every day."
    >
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Reveal className="glass rounded-2xl p-7 sm:p-9">
          <p className="text-base leading-relaxed text-muted-foreground">
            I care about software that feels considered — fast interfaces, clean APIs, and data
            models that hold up as a product grows. Most of my learning happens by building: I pick
            a problem I actually have, ship a working version, then refine architecture, testing and
            performance.
          </p>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            Right now I&apos;m going deeper on DSA and mastering Full Stack Development before i move 
            to applied AI using Python for analytics and modelling inside real product workflows 
            while keeping a daily algorithms habit so the fundamentals never rust.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              { icon: Code2, title: "Full-Stack", copy: "React, Node, Express, MongoDB" },
              { icon: BrainCircuit, title: "AI & Data", copy: "Python, pandas, scikit-learn" },
              { icon: Layers, title: "DSA", copy: "Daily problem solving practice" },
            ].map((f) => (
              <div key={f.title} className="rounded-xl border border-border bg-secondary/40 p-4">
                <f.icon className="size-5 text-accent" />
                <h3 className="mt-3 text-sm font-semibold">{f.title}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{f.copy}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="grid grid-cols-2 gap-4 content-start">
          {stats.map((s) => (
            <div key={s.label} className="glass rounded-2xl p-6">
              <div className="font-display text-3xl font-bold text-gradient">{s.value}</div>
              <div className="mt-1 text-xs text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="Tools I build with"
      description="The stack I reach for when turning an idea into something people can actually use."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group, i) => (
          <Reveal key={group.title} delay={i * 0.07} className="h-full">
            <div className="glass h-full rounded-2xl p-6">
              <h3 className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
                {group.title}
              </h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-border bg-secondary/50 px-2.5 py-1.5 text-xs text-foreground/90"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Journey() {
  return (
    <Section
      id="journey"
      eyebrow="Learning Journey"
      title="How I got here — and where I'm going"
    >
      <ol className="relative space-y-6 border-l border-border pl-6 sm:pl-8">
        {journey.map((step, i) => (
          <Reveal key={step.title} delay={i * 0.06}>
            <li className="relative">
              <span
                aria-hidden
                className="absolute top-6 -left-[31px] size-3 rounded-full bg-primary ring-4 ring-background sm:-left-[39px]"
              />
              <div className="glass rounded-2xl p-6">
                <span className="font-mono text-xs tracking-widest text-accent uppercase">
                  {step.period}
                </span>
                <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.detail}</p>
              </div>
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Academic background">
      <div className="grid gap-5 lg:grid-cols-2">
        {education.map((e, i) => (
          <Reveal key={e.school} delay={i * 0.08} className="h-full">
            <div className="glass h-full rounded-2xl p-7">
              <GraduationCap className="size-6 text-accent" />
              <h3 className="mt-4 text-lg font-semibold">{e.school}</h3>
              <p className="mt-1 text-sm text-foreground/85">{e.degree}</p>
              <p className="mt-3 font-mono text-xs tracking-widest text-muted-foreground uppercase">
                {e.period}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{e.detail}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Achievements() {
  return (
    <Section id="achievements" eyebrow="Achievements & Certifications" title="Milestones so far">
      <div className="grid gap-5 lg:grid-cols-2">
        <Reveal className="glass rounded-2xl p-7">
          <h3 className="flex items-center gap-2 text-lg font-semibold">
            <Award className="size-5 text-accent" /> Achievements
          </h3>
          <ul className="mt-5 space-y-4">
            {achievements.map((a) => (
              <li key={a} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                {a}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.08} className="glass rounded-2xl p-7">
          <h3 className="flex items-center gap-2 text-lg font-semibold">
            <BadgeCheck className="size-5 text-accent" /> Certifications
          </h3>
          <ul className="mt-5 space-y-3">
            {certifications.map((c) => (
              <li
                key={c.name}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl border border-border bg-secondary/40 px-4 py-3"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{c.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{c.issuer}</p>
                </div>
                <span className="shrink-0 font-mono text-xs text-accent">{c.year}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
