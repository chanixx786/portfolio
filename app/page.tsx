"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import Experience from "./experience";
import Certificate from "./certificate";
import { fetchProjects, type Project } from "@/lib/project";
import { Reveal } from "@/components/reveal";
import { ThemeToggle } from "@/components/theme-toggle";

const GALLERY_CARD_COUNT = 12;
const galleryTransforms = Array.from({ length: GALLERY_CARD_COUNT }, (_, i) => {
  const center = (GALLERY_CARD_COUNT - 1) / 2;
  const offset = (i - center) / center;
  const distance = Math.abs(offset);

  return `translateX(${Math.round(offset * 32)}px) scale(${(1 - distance * 0.12).toFixed(2)}) rotateY(${Math.round(-offset * 48)}deg) rotateZ(${(-offset * 3).toFixed(1)}deg)`;
});

const galleryFallbacks = [
  "from-violet-600 via-fuchsia-500 to-sky-400",
  "from-orange-500 via-rose-500 to-violet-600",
  "from-cyan-500 via-blue-600 to-violet-700",
  "from-emerald-400 via-teal-500 to-cyan-700",
  "from-amber-300 via-orange-500 to-red-600",
  "from-pink-400 via-fuchsia-600 to-indigo-700",
  "from-lime-400 via-emerald-500 to-teal-700",
  "from-slate-700 via-slate-900 to-violet-950",
];

export default function Home() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const galleryProjects = projects.length
    ? Array.from(
        { length: GALLERY_CARD_COUNT },
        (_, i) => projects[i % projects.length],
      )
    : [];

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
            <Image src="/logo.svg" alt="TABS logo" width={40} height={40} />
            <span className="font-bold">TABS</span>
          </Link>

          <ThemeToggle />
        </div>
      </header>

      <main className="relative z-10">
        <section className="relative flex h-svh min-h-[34rem] flex-col overflow-hidden pt-20 sm:pt-24">
          <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-violet-500 sm:text-sm">
              Christian Tabanao
            </p>
            <h1 className="mt-3 text-balance font-maven text-4xl font-bold leading-[0.98] tracking-[-0.06em] text-foreground sm:text-5xl lg:text-6xl">
              Beyond Code. Toward Impact.
            </h1>
          </div>

          <div className="relative mt-7 h-[clamp(11rem,27vh,19rem)] w-full overflow-hidden sm:mt-9">
            <div className="hero-gallery-track absolute left-1/2 top-1/2 flex w-max items-center gap-3 [perspective:1100px] hover:[animation-play-state:paused] sm:gap-4">
              {loading
                ? Array.from({ length: GALLERY_CARD_COUNT }, (_, i) => (
                    <div
                      key={i}
                      style={{ transform: galleryTransforms[i] }}
                      className="h-[clamp(8.5rem,20vh,13rem)] w-[clamp(5.75rem,10vw,10rem)] shrink-0 animate-pulse rounded-lg bg-muted shadow-2xl"
                    />
                  ))
                : galleryProjects.map((project, i) => (
                    <Link
                      key={`${project.slug}-${i}`}
                      href={`/project?repo=${encodeURIComponent(project.slug)}`}
                      aria-label={`View ${project.title}`}
                      style={{ transform: galleryTransforms[i] }}
                      className={`group relative h-[clamp(8.5rem,20vh,13rem)] w-[clamp(5.75rem,10vw,10rem)] shrink-0 overflow-hidden rounded-lg border border-white/20 bg-gradient-to-br transition-[filter,opacity] duration-300 hover:z-10 hover:opacity-100 focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${galleryFallbacks[i % galleryFallbacks.length]}`}
                    >
                      {project.image && (
                        <Image
                          src={project.image}
                          alt=""
                          fill
                          unoptimized
                          sizes="(min-width: 640px) 9rem, 6rem"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      )}
                      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent px-2 pb-2 pt-8 text-left text-[9px] font-semibold uppercase tracking-[0.12em] text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:text-[10px]">
                        {project.title}
                      </span>
                    </Link>
                  ))}
              {!loading && galleryProjects.length === 0 &&
                Array.from({ length: GALLERY_CARD_COUNT }, (_, i) => (
                  <div
                    key={i}
                    aria-hidden="true"
                    style={{ transform: galleryTransforms[i] }}
                    className={`h-[clamp(8.5rem,20vh,13rem)] w-[clamp(5.75rem,10vw,10rem)] shrink-0 rounded-lg bg-gradient-to-br shadow-2xl ${galleryFallbacks[i % galleryFallbacks.length]}`}
                  />
                ))}
            </div>
            <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-background via-background/75 to-transparent sm:w-32" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-background via-background/75 to-transparent sm:w-32" />
          </div>

          <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center px-6 pb-7 text-center sm:pb-10">
            <p className="text-pretty text-sm leading-6 text-foreground/60 sm:text-base">
              I&apos;m a Cebu-based developer who enjoys exploring new ideas and
              turning them into clear, practical products.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/project"
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-background transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Explore projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="mailto:christabanao331@gmail.com"
                className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:text-violet-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Let&apos;s talk
              </a>
            </div>
          </div>
        </section>

        <section className="flex min-h-svh items-start justify-center overflow-hidden px-6 py-24">
          <Reveal delay={300}>
            <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-12 text-center md:flex-row md:items-center md:justify-center md:gap-16">
              <Experience />
            </div>
          </Reveal>
        </section>

        <section className="flex min-h-svh items-start justify-center px-6 py-24">
          <Reveal delay={300}>
            <div className="mx-auto flex w-full max-w-5xl flex-col">
              <Certificate />
            </div>
          </Reveal>
        </section>
      </main>

      <footer id="contact" className="relative z-10 w-full text-white">
        <hr className="border-white/10" />
        <div className="mx-auto w-full max-w-5xl py-16">
          <div className="mx-6 flex flex-col gap-6 text-sm md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col gap-1">
              <span className="font-bold tracking-widest">TABS</span>
              <span className="text-white/60">
                Christian Tabanao &middot; Cebu City, Philippines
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
            &copy; {new Date().getFullYear()} Christian Tabanao. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
