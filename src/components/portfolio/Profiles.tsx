import { useEffect, useState } from "react";
import { Github, GitFork, Star, Users, Code2, ExternalLink } from "lucide-react";
import { Section, Reveal } from "./Section";
import { profile } from "@/data/portfolio";

type GhUser = {
  public_repos: number;
  followers: number;
  following: number;
  avatar_url: string;
  html_url: string;
  bio: string | null;
};

type GhRepo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
};

export function Profiles() {
  const [user, setUser] = useState<GhUser | null>(null);
  const [repos, setRepos] = useState<GhRepo[]>([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        // This is a public profile, so use unauthenticated API requests.
        // Never expose a GitHub token through a VITE_ client-side variable.
        const [u, r] = await Promise.all([
          fetch(`https://api.github.com/users/${profile.github}`),
          fetch(
            `https://api.github.com/users/${profile.github}/repos?sort=updated&per_page=4`,
          ),
        ]);
        if (!u.ok || !r.ok) throw new Error("github");
        const uj = (await u.json()) as GhUser;
        const rj = (await r.json()) as GhRepo[];
        if (!active) return;
        setUser(uj);
        setRepos(Array.isArray(rj) ? rj : []);
      } catch {
        if (active) setError(true);
      }
    };
    void load();
    return () => {
      active = false;
    };
  }, []);

  const stats = [
    {
      icon: Code2,
      label: "Public repos",
      value: user ? String(user.public_repos) : "—",
    },
    {
      icon: Users,
      label: "Followers",
      value: user ? String(user.followers) : "—",
    },
    {
      icon: Star,
      label: "Following",
      value: user ? String(user.following) : "—",
    },
  ];

  return (
    <Section
      id="profiles"
      eyebrow="GitHub & Coding Profiles"
      title="Where I write code every day"
      description="Live activity pulled straight from the GitHub API, plus the platforms where I practice algorithms."
    >
      <div className="grid gap-5 lg:grid-cols-[1fr_1fr]">
        <Reveal className="glass rounded-2xl p-7">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <Github className="size-6 shrink-0 text-accent" />
              <div className="min-w-0">
                <p className="truncate font-semibold">@{profile.github}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {error ? "Live stats unavailable right now" : (user?.bio ?? "Loading activity…")}
                </p>
              </div>
            </div>
            <a
              href={`https://github.com/${profile.github}`}
              target="_blank"
              rel="noreferrer"
              className="shrink-0 rounded-lg border border-border p-2 text-muted-foreground transition-colors hover:text-foreground"
              aria-label="Open GitHub profile"
            >
              <ExternalLink className="size-4" />
            </a>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3">
            {stats.map((s) => (
              <div key={s.label} className="rounded-xl border border-border bg-secondary/40 p-4">
                <s.icon className="size-4 text-accent" />
                <p className="mt-3 font-display text-xl font-bold">{s.value}</p>
                <p className="text-[11px] text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.08} className="glass rounded-2xl p-7">
          <h3 className="text-sm font-semibold">Recently updated repositories</h3>
          <ul className="mt-4 space-y-3">
            {repos.length === 0 ? (
              <li className="text-sm text-muted-foreground">
                {error ? "Couldn't reach GitHub — visit the profile directly." : "Fetching repos…"}
              </li>
            ) : (
              repos.map((r) => (
                <li key={r.id}>
                  <a
                    href={r.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="block rounded-xl border border-border bg-secondary/40 px-4 py-3 transition-colors hover:bg-secondary"
                  >
                    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                      <p className="truncate text-sm font-medium">{r.name}</p>
                      <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
                        {r.language ?? "—"}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                      {r.description ?? "No description"}
                    </p>
                    <div className="mt-2 flex gap-4 text-[11px] text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <Star className="size-3" /> {r.stargazers_count}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitFork className="size-3" /> {r.forks_count}
                      </span>
                    </div>
                  </a>
                </li>
              ))
            )}
          </ul>
        </Reveal>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        {[
          { label: "LeetCode", href: profile.leetcode, copy: "Daily DSA practice & contests" },
          { label: "LinkedIn", href: profile.linkedin, copy: "Experience, updates & network" },
        ].map((p, i) => (
          <Reveal key={p.label} delay={i * 0.06}>
            <a
              href={p.href}
              target="_blank"
              rel="noreferrer"
              className="glass grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-2xl p-6 transition-transform hover:scale-[1.01]"
            >
              <span className="min-w-0">
                <span className="block font-semibold">{p.label}</span>
                <span className="block truncate text-xs text-muted-foreground">{p.copy}</span>
              </span>
              <ExternalLink className="size-4 shrink-0 text-accent" />
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
