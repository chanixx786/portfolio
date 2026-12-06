import { github } from "@/lib/site";

export const STARRED_PAGE_SIZE = 6;

export type StarredProject = {
  id: number;
  name: string;
  owner: string;
  description: string | null;
  language: string | null;
  stars: number;
  url: string;
  updatedAt: string;
};

export type StarredPage = {
  projects: StarredProject[];
  page: number;
  perPage: number;
  hasMore: boolean;
  username: string;
  error: string | null;
  status: number;
};

type GithubRepo = {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  html_url: string;
  stargazers_count?: number;
  pushed_at?: string;
  updated_at?: string;
  owner?: { login?: string };
};

export function resolveGithubUsername() {
  const configured = process.env.GITHUB_USERNAME?.trim();
  return configured || github.username;
}

function emptyPage(
  page: number,
  perPage: number,
  username: string,
  error: string,
  status: number,
): StarredPage {
  return {
    projects: [],
    page,
    perPage,
    hasMore: false,
    username,
    error,
    status,
  };
}

function mapRepo(repo: GithubRepo): StarredProject {
  return {
    id: repo.id,
    name: repo.name,
    owner: repo.owner?.login ?? "",
    description: repo.description,
    language: repo.language,
    stars: repo.stargazers_count ?? 0,
    url: repo.html_url,
    updatedAt: repo.pushed_at ?? repo.updated_at ?? "",
  };
}

export async function getStarredPage(
  page = 1,
  perPage = STARRED_PAGE_SIZE,
): Promise<StarredPage> {
  const username = resolveGithubUsername();
  const safePage = Number.isFinite(page) ? Math.max(1, Math.trunc(page)) : 1;
  const safePerPage = Number.isFinite(perPage)
    ? Math.min(30, Math.max(1, Math.trunc(perPage)))
    : STARRED_PAGE_SIZE;

  const url = new URL(
    `https://api.github.com/users/${encodeURIComponent(username)}/starred`,
  );
  url.searchParams.set("sort", "updated");
  url.searchParams.set("direction", "desc");
  url.searchParams.set("per_page", String(safePerPage));
  url.searchParams.set("page", String(safePage));

  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "christian-tabanao-portfolio",
    "X-GitHub-Api-Version": "2022-11-28",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const load = (init: RequestInit) => fetch(url, init);

  try {
    let response = await load({
      headers,
      cache: "no-store",
    });

    if (response.status === 401 && headers.Authorization) {
      delete headers.Authorization;
      response = await load({ headers, cache: "no-store" });
    }

    if (response.status >= 500) {
      response = await load({ headers, cache: "no-store" });
    }

    if (response.status === 403 || response.status === 429) {
      return emptyPage(
        safePage,
        safePerPage,
        username,
        "GitHub's rate limit was reached, so starred repositories cannot be loaded right now.",
        429,
      );
    }

    if (response.status === 404) {
      return emptyPage(
        safePage,
        safePerPage,
        username,
        `The GitHub account ${username} could not be found.`,
        404,
      );
    }

    if (!response.ok) {
      return emptyPage(
        safePage,
        safePerPage,
        username,
        "Starred repositories could not be loaded.",
        response.status,
      );
    }

    const data: unknown = await response.json();
    if (!Array.isArray(data)) {
      return emptyPage(
        safePage,
        safePerPage,
        username,
        "Starred repositories could not be loaded.",
        502,
      );
    }

    const projects = (data as GithubRepo[])
      .filter((repo) => repo && typeof repo.id === "number" && repo.name && repo.html_url)
      .map(mapRepo)
      .sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt));

    const link = response.headers.get("link") ?? "";
    const hasMore = /rel="next"/i.test(link);

    return {
      projects,
      page: safePage,
      perPage: safePerPage,
      hasMore,
      username,
      error: null,
      status: 200,
    };
  } catch {
    return emptyPage(
      safePage,
      safePerPage,
      username,
      "Starred repositories could not be loaded.",
      503,
    );
  }
}
