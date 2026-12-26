import { useCallback, useEffect, useState } from "react";
import type { DatasetKey, RouteKey } from "@/types";

export type ReadingStage = "primary-school" | "middle-school";

export type AppRoute =
  | { section: "home" }
  | { section: "vocab"; track: DatasetKey }
  | { section: "phrases"; packId?: string }
  | { section: "reading"; stage: ReadingStage }
  | { section: "studio" };

export interface ResolvedLocation {
  route: AppRoute;
  canonicalPath: string;
  queryParams: URLSearchParams;
  needsCanonicalReplace: boolean;
}

const VALID_TRACKS = new Set<DatasetKey>([
  "pep-3-1",
  "pep-3-2",
  "primary-school",
  "middle-school",
]);

const VALID_STAGES = new Set<ReadingStage>(["primary-school", "middle-school"]);

export const DEFAULT_VOCAB_TRACK: DatasetKey = "pep-3-1";
export const DEFAULT_READING_STAGE: ReadingStage = "primary-school";

export function routeToCanonicalPath(route: AppRoute): string {
  switch (route.section) {
    case "home":
      return "/";
    case "vocab":
      return `/vocab/${route.track}`;
    case "phrases":
      return route.packId ? `/phrases/${encodeURIComponent(route.packId)}` : "/phrases";
    case "reading":
      return `/reading/${route.stage}`;
    case "studio":
      return "/studio";
  }
}

export function routeToLegacyKey(route: AppRoute): RouteKey {
  if (route.section === "vocab") return route.track;
  if (route.section === "reading") return `docs/${route.stage}`;
  if (route.section === "studio") return "custom";
  return "middle-school";
}

function parseLegacyHash(hash: string): { path: string; search: string } | null {
  if (!hash || hash === "#" || hash === "#/") return null;
  const withoutHash = hash.replace(/^#\/?/, "");
  if (!withoutHash) return null;
  const qIdx = withoutHash.indexOf("?");
  const rawPath = (qIdx >= 0 ? withoutHash.slice(0, qIdx) : withoutHash).replace(/\/+$/, "");
  const rawSearch = qIdx >= 0 ? withoutHash.slice(qIdx + 1) : "";
  return { path: rawPath, search: rawSearch };
}

/**
 * Resolve any semantic path OR legacy hash / legacy path into a canonical AppRoute.
 * Guarantees 100% backward compatibility for:
 *   - /#/middle-school, /#/primary-school, /#/pep-3-1, /#/pep-3-2
 *   - /#/docs/primary-school, /#/docs/middle-school
 *   - /#/custom?deck=..., /custom?deck=...
 *   - /lesson-look, /lesson-look?set=take&focus=...
 */
export function resolveLocation(
  pathname: string,
  search: string,
  hash: string,
): ResolvedLocation {
  const cleanPath = pathname.replace(/\/+$/, "") || "/";
  const searchParams = new URLSearchParams(search);

  // 1. Legacy hash routes when landing on "/" (e.g. from static SEO pages or old bookmarks)
  if (cleanPath === "/") {
    const legacy = parseLegacyHash(hash);
    if (legacy) {
      const mergedParams = new URLSearchParams(legacy.search);
      searchParams.forEach((v, k) => {
        if (!mergedParams.has(k)) mergedParams.set(k, v);
      });

      if (VALID_TRACKS.has(legacy.path as DatasetKey)) {
        const route: AppRoute = { section: "vocab", track: legacy.path as DatasetKey };
        return {
          route,
          canonicalPath: routeToCanonicalPath(route),
          queryParams: mergedParams,
          needsCanonicalReplace: true,
        };
      }
      if (legacy.path === "docs/primary-school" || legacy.path === "docs/middle-school") {
        const stage = legacy.path.replace("docs/", "") as ReadingStage;
        const route: AppRoute = { section: "reading", stage };
        return {
          route,
          canonicalPath: routeToCanonicalPath(route),
          queryParams: mergedParams,
          needsCanonicalReplace: true,
        };
      }
      if (legacy.path === "custom") {
        const route: AppRoute = { section: "studio" };
        return {
          route,
          canonicalPath: "/studio",
          queryParams: mergedParams,
          needsCanonicalReplace: true,
        };
      }
    }
    return {
      route: { section: "home" },
      canonicalPath: "/",
      queryParams: searchParams,
      needsCanonicalReplace: false,
    };
  }

  // 2. Legacy /lesson-look -> /phrases/:pack
  if (cleanPath === "/lesson-look") {
    const setParam = searchParams.get("set")?.trim();
    const packId = setParam || "look";
    searchParams.delete("set");
    const route: AppRoute = { section: "phrases", packId };
    return {
      route,
      canonicalPath: routeToCanonicalPath(route),
      queryParams: searchParams,
      needsCanonicalReplace: true,
    };
  }

  // 3. Semantic /phrases and /phrases/:pack
  const phraseMatch = cleanPath.match(/^\/phrases(?:\/([^/]+))?$/);
  if (phraseMatch) {
    const packId = phraseMatch[1] ? decodeURIComponent(phraseMatch[1]) : undefined;
    const route: AppRoute = { section: "phrases", packId };
    return {
      route,
      canonicalPath: routeToCanonicalPath(route),
      queryParams: searchParams,
      needsCanonicalReplace: false,
    };
  }

  // 4. Semantic /vocab and /vocab/:track
  const vocabMatch = cleanPath.match(/^\/vocab(?:\/([^/]+))?$/);
  if (vocabMatch) {
    const rawTrack = vocabMatch[1] as DatasetKey | undefined;
    const track = rawTrack && VALID_TRACKS.has(rawTrack) ? rawTrack : DEFAULT_VOCAB_TRACK;
    const route: AppRoute = { section: "vocab", track };
    return {
      route,
      canonicalPath: routeToCanonicalPath(route),
      queryParams: searchParams,
      needsCanonicalReplace: !rawTrack || rawTrack !== track,
    };
  }

  // 5. Semantic /reading and /reading/:stage
  const readingMatch = cleanPath.match(/^\/reading(?:\/([^/]+))?$/);
  if (readingMatch) {
    const rawStage = readingMatch[1] as ReadingStage | undefined;
    const stage = rawStage && VALID_STAGES.has(rawStage) ? rawStage : DEFAULT_READING_STAGE;
    const route: AppRoute = { section: "reading", stage };
    return {
      route,
      canonicalPath: routeToCanonicalPath(route),
      queryParams: searchParams,
      needsCanonicalReplace: !rawStage || rawStage !== stage,
    };
  }

  // 6. Semantic /studio + legacy /custom
  if (cleanPath === "/studio" || cleanPath === "/custom") {
    return {
      route: { section: "studio" },
      canonicalPath: "/studio",
      queryParams: searchParams,
      needsCanonicalReplace: cleanPath === "/custom",
    };
  }

  // Fallback to Home
  return {
    route: { section: "home" },
    canonicalPath: "/",
    queryParams: searchParams,
    needsCanonicalReplace: cleanPath !== "/",
  };
}

function readBrowserLocation(): ResolvedLocation {
  if (typeof window === "undefined") {
    return {
      route: { section: "home" },
      canonicalPath: "/",
      queryParams: new URLSearchParams(),
      needsCanonicalReplace: false,
    };
  }
  return resolveLocation(
    window.location.pathname,
    window.location.search,
    window.location.hash,
  );
}

export function useAppRouter() {
  const [resolved, setResolved] = useState<ResolvedLocation>(() => readBrowserLocation());

  const syncFromWindow = useCallback(() => {
    const next = readBrowserLocation();
    if (next.needsCanonicalReplace && typeof window !== "undefined") {
      const qs = next.queryParams.toString();
      const targetUrl = qs ? `${next.canonicalPath}?${qs}` : next.canonicalPath;
      window.history.replaceState({}, "", targetUrl);
    }
    setResolved(next);
  }, []);

  useEffect(() => {
    if (resolved.needsCanonicalReplace && typeof window !== "undefined") {
      const qs = resolved.queryParams.toString();
      const targetUrl = qs ? `${resolved.canonicalPath}?${qs}` : resolved.canonicalPath;
      window.history.replaceState({}, "", targetUrl);
    }
    window.addEventListener("popstate", syncFromWindow);
    window.addEventListener("hashchange", syncFromWindow);
    return () => {
      window.removeEventListener("popstate", syncFromWindow);
      window.removeEventListener("hashchange", syncFromWindow);
    };
  }, [resolved.canonicalPath, resolved.needsCanonicalReplace, resolved.queryParams, syncFromWindow]);

  const navigate = useCallback((path: string, opts?: { replace?: boolean }) => {
    if (typeof window === "undefined") return;
    const url = new URL(path, window.location.origin);
    const next = resolveLocation(url.pathname, url.search, url.hash);
    const qs = next.queryParams.toString();
    const targetUrl = qs ? `${next.canonicalPath}?${qs}` : next.canonicalPath;

    if (opts?.replace) {
      window.history.replaceState({}, "", targetUrl);
    } else if (window.location.pathname + window.location.search !== targetUrl) {
      window.history.pushState({}, "", targetUrl);
    }
    setResolved({ ...next, needsCanonicalReplace: false });
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, []);

  return {
    route: resolved.route,
    canonicalPath: resolved.canonicalPath,
    queryParams: resolved.queryParams,
    navigate,
  };
}
