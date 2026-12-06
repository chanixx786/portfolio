import { NextRequest, NextResponse } from "next/server";
import { getStarredPage, STARRED_PAGE_SIZE } from "@/lib/github";

export async function GET(request: NextRequest) {
  const pageParam = Number(request.nextUrl.searchParams.get("page") ?? "1");
  const perPageParam = Number(
    request.nextUrl.searchParams.get("per_page") ?? String(STARRED_PAGE_SIZE),
  );

  const result = await getStarredPage(pageParam, perPageParam);

  return NextResponse.json(result, {
    status: result.status,
    headers: { "Cache-Control": "no-store" },
  });
}
