"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { StarredPage, StarredProject } from "@/lib/github";

function mergeProjects(current: StarredProject[], next: StarredProject[]) {
  const byId = new Map<number, StarredProject>();
  for (const project of [...current, ...next]) byId.set(project.id, project);
  return [...byId.values()].sort(
    (a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt),
  );
}

function centerCard(
  scroller: HTMLDivElement,
  index: number,
  behavior: ScrollBehavior,
) {
  const card = scroller.querySelectorAll<HTMLElement>(".work-card")[index];
  if (!card) return;
  const scrollerRect = scroller.getBoundingClientRect();
  const cardRect = card.getBoundingClientRect();
  const delta =
    cardRect.left - scrollerRect.left - (scroller.clientWidth - cardRect.width) / 2;
  scroller.scrollTo({
    left: scroller.scrollLeft + delta,
    behavior,
  });
}

export function WorkSkeleton() {
  return (
    <div className="work-scroller" aria-hidden="true">
      {Array.from({ length: 2 }, (_, index) => (
        <div key={index} className="work-card rounded-[10px] bg-[#161618]" />
      ))}
    </div>
  );
}

export function SelectedWork({ initial }: { initial: StarredPage }) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const hasAligned = useRef(false);
  const [projects, setProjects] = useState(initial.projects);
  const [page, setPage] = useState(initial.page);
  const [hasMore, setHasMore] = useState(initial.hasMore);
  const [error, setError] = useState(initial.error);
  const [loadingMore, setLoadingMore] = useState(false);
  const [reloading, setReloading] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    let ignore = false;

    async function refresh() {
      try {
        const response = await fetch(
          `/api/github?page=1&per_page=${initial.perPage}`,
          { cache: "no-store" },
        );
        const data = (await response.json()) as StarredPage;
        if (ignore) return;
        setProjects(data.projects);
        setPage(data.page);
        setHasMore(data.hasMore);
        setError(data.error);
      } catch {
        // Keep the list already on screen if this refresh fails.
      }
    }

    refresh();
    const onVisible = () => {
      if (document.visibilityState === "visible") refresh();
    };
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      ignore = true;
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [initial.perPage]);

  useEffect(() => {
    setIndex((current) => Math.min(current, Math.max(projects.length - 1, 0)));
  }, [projects.length]);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const behavior: ScrollBehavior =
      !hasAligned.current ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth";
    hasAligned.current = true;
    centerCard(scroller, index, behavior);

    const onResize = () => centerCard(scroller, index, "auto");
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [index, projects.length]);

  function step(direction: -1 | 1) {
    const next = index + direction;
    if (next < 0 || next >= projects.length) return;
    setIndex(next);
  }

  async function reload() {
    setReloading(true);
    try {
      const response = await fetch(
        `/api/github?page=1&per_page=${initial.perPage}`,
        { cache: "no-store" },
      );
      const data = (await response.json()) as StarredPage;
      setProjects(data.projects);
      setPage(data.page);
      setHasMore(data.hasMore);
      setError(data.error);
    } catch {
      setError("Starred repositories could not be loaded.");
    } finally {
      setReloading(false);
    }
  }

  async function loadMore() {
    setLoadingMore(true);
    try {
      const response = await fetch(
        `/api/github?page=${page + 1}&per_page=${initial.perPage}`,
        { cache: "no-store" },
      );
      const data = (await response.json()) as StarredPage;
      if (data.error) {
        setError(data.error);
        return;
      }
      setProjects((current) => mergeProjects(current, data.projects));
      setPage(data.page);
      setHasMore(data.hasMore);
      setError(null);
    } catch {
      setError("More starred repositories could not be loaded.");
    } finally {
      setLoadingMore(false);
    }
  }

  if (reloading) return <WorkSkeleton />;

  if (projects.length === 0) {
    return (
      <div className="column">
        <p className="text-sm text-[#918484]" role="status">
          {error ?? "No starred repositories yet."}
        </p>
        {error ? (
          <button
            type="button"
            onClick={reload}
            className="mt-4 text-sm text-[#161618] underline-offset-4 transition-opacity duration-200 hover:opacity-60"
          >
            Try again
          </button>
        ) : null}
      </div>
    );
  }

  const hasMany = projects.length > 1;

  return (
    <div>
      <div className="relative">
        <div
          ref={scrollerRef}
          className="work-scroller"
          role="region"
          aria-label="Starred GitHub repositories"
        >
          {projects.map((project) => (
            <a
              key={project.id}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="work-card group flex flex-col justify-end rounded-[10px] bg-[#161618] p-6 text-[#FAFAF7] transition-transform duration-300 ease-out hover:-translate-y-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#161618] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-8"
            >
              <h3 className="line-clamp-2 text-xl font-semibold tracking-tight sm:text-2xl">
                {project.name}
              </h3>
              <p className="mt-2 line-clamp-3 text-sm leading-6 text-[#918484]">
                {project.description?.trim() || "No description provided."}
              </p>
              <span className="sr-only">Opens the GitHub repository in a new tab.</span>
            </a>
          ))}
        </div>

        {hasMany ? (
          <>
            <button
              type="button"
              aria-label="Previous project"
              disabled={index === 0}
              onClick={() => step(-1)}
              className="absolute top-1/2 left-2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#FAFAF7] text-[#161618] ring-1 ring-[#161618] transition-opacity duration-200 hover:opacity-70 disabled:opacity-30 sm:left-6"
            >
              <ChevronLeft aria-hidden="true" className="size-5" />
            </button>
            <button
              type="button"
              aria-label="Next project"
              disabled={index === projects.length - 1}
              onClick={() => step(1)}
              className="absolute top-1/2 right-2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#FAFAF7] text-[#161618] ring-1 ring-[#161618] transition-opacity duration-200 hover:opacity-70 disabled:opacity-30 sm:right-6"
            >
              <ChevronRight aria-hidden="true" className="size-5" />
            </button>
          </>
        ) : null}
      </div>

      {hasMore || error ? (
        <div className="column mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          {hasMore ? (
            <button
              type="button"
              onClick={loadMore}
              disabled={loadingMore}
              className="text-sm text-[#161618] underline-offset-4 transition-opacity duration-200 hover:opacity-60 disabled:opacity-50"
            >
              {loadingMore ? "Loading…" : "Show more"}
            </button>
          ) : null}
          {error ? (
            <p className="text-sm text-[#918484]" role="status">
              {error}
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
