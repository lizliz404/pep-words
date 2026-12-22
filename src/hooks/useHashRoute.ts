import { useEffect, useState } from "react";
import type { RouteKey } from "@/types";

export const DEFAULT_ROUTE: RouteKey = "middle-school";

const VALID_ROUTES = new Set<RouteKey>([
  "middle-school",
  "primary-school",
  "pep-3-1",
  "pep-3-2",
  "docs/middle-school",
  "docs/primary-school",
  "custom",
]);

export function routeToHash(route: RouteKey) {
  return `#/${route}`;
}

export function parseHashLocation(hash: string): {
  route: RouteKey;
  queryParams: URLSearchParams;
  hasQuery: boolean;
} {
  const withoutHash = hash.replace(/^#\/?/, "");
  const qIdx = withoutHash.indexOf("?");
  const rawPath = (qIdx >= 0 ? withoutHash.slice(0, qIdx) : withoutHash).replace(/\/+$/, "");
  const rawQuery = qIdx >= 0 ? withoutHash.slice(qIdx + 1) : "";
  const route = VALID_ROUTES.has(rawPath as RouteKey) ? (rawPath as RouteKey) : DEFAULT_ROUTE;
  return {
    route,
    queryParams: new URLSearchParams(rawQuery),
    hasQuery: qIdx >= 0,
  };
}

export function normalizeHashRoute(hash: string): RouteKey {
  return parseHashLocation(hash).route;
}

export function useHashRoute() {
  const [state, setState] = useState<{ route: RouteKey; queryString: string }>(() => {
    if (typeof window === "undefined") {
      return { route: DEFAULT_ROUTE, queryString: "" };
    }
    const parsed = parseHashLocation(window.location.hash);
    return { route: parsed.route, queryString: parsed.queryParams.toString() };
  });

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const parsed = parseHashLocation(window.location.hash);
    const expectedHash = parsed.hasQuery
      ? `${routeToHash(parsed.route)}?${parsed.queryParams.toString()}`
      : routeToHash(parsed.route);

    if (!window.location.hash || window.location.hash === "#" || window.location.hash === "#/") {
      window.location.hash = routeToHash(parsed.route);
    } else if (window.location.hash !== expectedHash && !parsed.hasQuery) {
      window.location.hash = expectedHash;
    } else {
      setState({ route: parsed.route, queryString: parsed.queryParams.toString() });
    }

    const handleHashChange = () => {
      const next = parseHashLocation(window.location.hash);
      setState({ route: next.route, queryString: next.queryParams.toString() });
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  const navigate = (nextRoute: RouteKey) => {
    const nextHash = routeToHash(nextRoute);
    if (window.location.hash === nextHash) {
      setState({ route: nextRoute, queryString: "" });
      return;
    }
    window.location.hash = nextHash;
  };

  return {
    route: state.route,
    queryParams: new URLSearchParams(state.queryString),
    queryString: state.queryString,
    navigate,
  };
}
