"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ExternalLink, GitBranch, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { fetchProjects, type Project } from "@/lib/project";

export default function ProjectPage() {
  const containerRef = useRef<HTMLElement>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [status, setStatus] = useState<"loading" | "error" | "done">("loading");

  useEffect(() => {
    fetchProjects()
      .then((p) => {
        setProjects(p);
        setStatus("done");
      })
      .catch(() => setStatus("error"));
  }, []);

  // Jump to the project that was clicked (?repo=slug)
  useEffect(() => {
    if (status !== "done") return;
    const el = containerRef.current;
    const repo = new URLSearchParams(window.location.search).get("repo");
    if (!el || !repo) return;

    const index = projects.findIndex((p) => p.slug === repo.toLowerCase());
    if (index > 0) {
      el.scrollTo({ left: index * el.clientWidth, behavior: "auto" });
    }
  }, [status, projects]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let locked = false;

    const onWheel = (e: WheelEvent) => {
      // let native horizontal gestures (trackpads) through
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

      e.preventDefault();
      if (locked) return;
      locked = true;

      el.scrollBy({
        left: (e.deltaY > 0 ? 1 : -1) * el.clientWidth,
        behavior: "smooth",
      });

      setTimeout(() => {
        locked = false;
      }, 700);
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  return (
    <div className="flex h-svh flex-col gap-4 py-6 md:py-10">
      <header className="flex items-center gap-x-4 px-6 text-foreground/60 md:px-10">
        <Link href="/" aria-label="Back to home">
          <ArrowLeft aria-hidden="true" />
        </Link>
        <h1 className="text-2xl font-bold uppercase tracking-widest">
          Selected Projects
        </h1>
      </header>

      <main
        ref={containerRef}
        className="flex min-h-0 w-full flex-1 snap-x snap-mandatory overflow-x-auto overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {status !== "done" || projects.length === 0 ? (
          <section className="flex h-full w-full shrink-0 grow-0 basis-full items-center justify-center px-6 md:px-10">
            <p className="text-sm text-foreground/60">
              {status === "loading" && "Loading projects..."}
              {status === "error" && "Could not load projects from GitHub."}
              {status === "done" && "No starred repositories found."}
            </p>
          </section>
        ) : (
          projects.map((project, i) => (
            <section
              key={project.title}
              className="h-full w-full shrink-0 grow-0 basis-full snap-start snap-always overflow-y-auto px-6 md:overflow-hidden md:px-10"
            >
              <div className="grid grid-cols-1 gap-4 md:h-full md:min-h-0 md:grid-cols-12 md:grid-rows-6">
                {/* Main image */}
                <div className="relative aspect-video min-h-0 overflow-hidden rounded-xl border border-foreground/10 md:col-span-8 md:row-span-6 md:aspect-auto">
                  {project.image && (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      priority={i === 0}
                      unoptimized={project.image.startsWith("http")}
                      sizes="(min-width: 768px) 66vw, 100vw"
                      className="object-cover"
                    />
                  )}
                </div>

                {/* Title and quick links */}
                <div className="flex min-h-0 flex-col justify-between overflow-hidden rounded-xl border border-foreground/10 bg-foreground/[0.03] p-5 md:col-span-4 md:row-span-2">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-violet-500">
                      <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      {project.stars} {project.stars === 1 ? "star" : "stars"}
                    </div>
                    <h2 className="mt-3 font-maven-pro text-3xl font-bold leading-none text-foreground uppercase md:text-4xl">
                      {project.title}
                    </h2>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-foreground/15 px-3 py-1.5 text-xs font-medium text-foreground/70 transition-colors hover:border-violet-500 hover:text-violet-500"
                      >
                        <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                        Source
                      </a>
                    )}
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/40 bg-violet-500/10 px-3 py-1.5 text-xs font-medium text-violet-500 transition-colors hover:bg-violet-500 hover:text-white"
                      >
                        Live demo
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Description tile */}
                <div className="flex min-h-0 flex-col justify-between overflow-hidden rounded-xl border border-foreground/10 p-5 md:col-span-4 md:row-span-2">
                  <p className="text-sm leading-relaxed text-foreground/70">
                    {project.description}
                  </p>
                  {project.lastUpdated && (
                    <p className="mt-4 text-xs text-foreground/45">
                      Updated {new Intl.DateTimeFormat("en", { month: "short", year: "numeric" }).format(new Date(project.lastUpdated))}
                    </p>
                  )}
                </div>

                {/* Tech tile */}
                <div className="flex min-h-0 flex-wrap content-start gap-2 overflow-hidden rounded-xl border border-foreground/10 bg-black p-5 md:col-span-3 md:row-span-2">
                  {project.tech.map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className="border border-violet-500 text-white"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>

                {/* Counter tile */}
                <div className="flex min-h-0 flex-col items-center justify-center overflow-hidden rounded-xl border border-foreground/10 bg-black p-3 text-white md:col-span-1 md:row-span-2">
                  <span className="text-lg font-bold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-xs text-foreground/50">
                    / {String(projects.length).padStart(2, "0")}
                  </span>
                </div>
              </div>
            </section>
          ))
        )}
      </main>
    </div>
  );
}
