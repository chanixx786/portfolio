"use client";

import Link from "next/link";
import { Mail, Star } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Experience from "./experience";
import { useEffect, useState } from "react";
import { fetchProjects, type Project } from "@/lib/project";
import { Reveal } from "@/components/reveal";
import Certificate from "./certificate";
import { ThemeToggle } from "@/components/theme-toggle";

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/chanixx786",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/christian-tabanao-952546301/",
    icon: FaLinkedin,
  },
  {
    label: "Email",
    href: "mailto:christabanao331@gmail.com",
    icon: Mail,
  },
];

const PATTERN = [
  "col-span-2 row-span-2",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-1 row-span-2",
  "col-span-1 row-span-1",
  "col-span-1 row-span-2",
  "col-span-1 row-span-1",
  "col-span-3 row-span-1",
];

const tileClass = (i: number) => PATTERN[i % PATTERN.length];

// Set a number to cap how many tiles show on the home page
const MAX_TILES = Infinity;
const COLS = 3;
const ROW_DELAY = 250; // ms added per row
const COL_DELAY = 120;

function gridPositions(count: number) {
  const taken = new Set<string>();

  const fits = (r: number, c: number, cs: number, rs: number) => {
    if (c + cs > COLS) return false;
    for (let y = r; y < r + rs; y++)
      for (let x = c; x < c + cs; x++) if (taken.has(`${y}-${x}`)) return false;
    return true;
  };

  return Array.from({ length: count }, (_, i) => {
    const cls = tileClass(i);
    const cs = Number(cls.match(/col-span-(\d)/)?.[1] ?? 1);
    const rs = Number(cls.match(/row-span-(\d)/)?.[1] ?? 1);

    for (let r = 0; ; r++) {
      for (let c = 0; c < COLS; c++) {
        if (fits(r, c, cs, rs)) {
          for (let y = r; y < r + rs; y++)
            for (let x = c; x < c + cs; x++) taken.add(`${y}-${x}`);
          return { row: r, col: c };
        }
      }
    }
  });
}

export default function Home() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const positions = gridPositions(projects.length);

  useEffect(() => {
    fetchProjects()
      .then(setProjects)
      .catch(() => setProjects([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="relative min-h-svh text-foreground">
      <header>
        <div className="absolute inset-x-0 top-0 z-50 flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="flex items-center gap-2 text-lg font-semibold"
          >
            <img src="/logo.svg" alt="Logo" width={40} height={40} />
            <span className="font-bold">TABS</span>
          </Link>

          <ThemeToggle />
        </div>
      </header>

      <main className="relative z-10">
        <section className="flex min-h-svh items-center justify-center overflow-hidden px-6 py-24">
          <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-12 text-center md:flex-row md:items-center md:justify-center md:gap-16">
            {/* Left */}
            <div className="flex w-full max-w-xl flex-col gap-12 md:text-left">
              <div>
                <p className="text-sm text-foreground/60 md:text-base">
                  Hi, I&apos;m
                </p>

                <h1 className="mt-2 text-balance text-xl tracking-widest font-bold tracking-tight font-maven-pro text-foreground sm:text-5xl">
                  Christian Tabanao
                </h1>
              </div>

              <div className="flex flex-col items-center gap-12 md:items-start">
                <p className="max-w-2xl text-pretty text-base leading-relaxed text-foreground/60 md:text-sm">
                  I enjoy exploring new ideas, building meaningful projects, and
                  finding practical solutions to problems. I&apos;m always
                  looking for opportunities to learn, grow, and turn ideas into
                  something useful.
                </p>

                <div className="flex flex-col items-center gap-3 md:items-start">
                  <p className="text-sm text-foreground/60">Find me online</p>

                  <ul className="flex items-center gap-3">
                    {socials.map(({ label, href, icon: Icon }) => (
                      <li key={label}>
                        <a
                          href={href}
                          target={
                            href.startsWith("http") ? "_blank" : undefined
                          }
                          rel={
                            href.startsWith("http")
                              ? "noopener noreferrer"
                              : undefined
                          }
                          aria-label={label}
                          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background/60 text-foreground/80 backdrop-blur transition-colors hover:border-primary/50 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Moodboard [Projects] */}
            <div className="w-full max-w-sm">
              <div className="grid auto-rows-[100px] grid-flow-dense grid-cols-3 gap-2">
                {loading
                  ? PATTERN.map((className, i) => (
                      <div
                        key={i}
                        className={`animate-pulse rounded-xl bg-muted ${className}`}
                      />
                    ))
                  : projects.slice(0, MAX_TILES).map((project, i) => (
                      <Reveal
                        key={project.slug}
                        delay={
                          positions[i].row * ROW_DELAY +
                          positions[i].col * COL_DELAY
                        }
                        duration={1000}
                      >
                        <Link
                          href={`/project?repo=${encodeURIComponent(project.slug)}`}
                          className={`group relative overflow-hidden rounded-xl bg-muted shadow shadow-2xl ${tileClass(i)}`}
                        >
                          {project.image && (
                            <img
                              src={project.image}
                              alt={project.title}
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          )}

                          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                          <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-full bg-black/65 px-2 py-1 text-[10px] font-medium text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
                            <Star className="h-3 w-3 fill-current text-violet-300" aria-hidden="true" />
                            {project.stars}
                          </span>

                          <span className="absolute bottom-2 left-2 text-xs font-medium text-white uppercase tracking-widest opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                            {project.title}
                          </span>
                        </Link>
                      </Reveal>
                    ))}
              </div>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section className="flex min-h-svh items-start justify-center overflow-hidden px-6 py-24">
          <Reveal delay={300}>
            <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-12 text-center md:flex-row md:items-center md:justify-center md:gap-16">
              <Experience />
            </div>
          </Reveal>
        </section>

        {/* Certificate Section */}
        <section className="flex h-svh min-h-svh items-center justify-center overflow-hidden px-6 py-24">
          <Reveal delay={300}>
            <div className="mx-auto flex h-[calc(100svh-12rem)] w-full max-w-5xl flex-col">
              <Certificate />
            </div>
          </Reveal>
        </section>
      </main>
      <footer id="contact" className="relative z-10 w-full text-white">
        <hr className="border-white/10" />
        <div className="mx-auto w-full max-w-5xl py-16">
          {/* Bottom bar */}
          <div className="mx-6 flex flex-col gap-6 text-sm md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col gap-1">
              <span className="font-bold tracking-widest">TABS</span>
              <span className="text-white/60">
                Christian Tabanao · Cebu City, Philippines
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-xs uppercase tracking-widest text-white/60">
                Email
              </span>
              <a
                href="mailto:christabanao331@gmail.com"
                className="transition-colors hover:text-violet-400"
              >
                christabanao331@gmail.com
              </a>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-xs uppercase tracking-widest text-white/60">
                Explore
              </span>
              <Link
                href="/project"
                className="transition-colors hover:text-violet-400"
              >
                Projects
              </Link>
            </div>
          </div>

          <p className="mx-6 mt-8 text-xs text-white/40">
            © {new Date().getFullYear()} Christian Tabanao. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
