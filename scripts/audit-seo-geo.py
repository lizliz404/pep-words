#!/usr/bin/env python3
"""Automated SEO & GEO verifier for PEP Words.

Validates:
  1. public/llms.txt and public/llms-full.txt (presence, non-empty, key markers).
  2. public/robots.txt (Sitemap directive, traditional & AI crawler Allow rules).
  3. public/sitemap.xml (well-formed XML, zero duplicates, zero dead /seo/ links, core routes).
  4. index.html (title, description, canonical, llms alternate, valid JSON-LD graph).
  5. 100% of generated HTML files under public/seo/ (title, description, canonical,
     100% valid JSON-LD, required Schema.org types, zero legacy hash links).
"""

from __future__ import annotations

import json
import re
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PUBLIC_DIR = ROOT / "public"
SEO_DIR = PUBLIC_DIR / "seo"
SITE_URL = "https://pep-words.lizliz.xyz"

REQUIRED_CRAWLERS = [
    "Googlebot",
    "Bingbot",
    "Baiduspider",
    "Sogou",
    "360Spider",
    "OAI-SearchBot",
    "GPTBot",
    "ChatGPT-User",
    "PerplexityBot",
    "ClaudeBot",
    "Applebot-Extended",
    "Bytespider",
    "Google-Extended",
]

REQUIRED_CORE_ROUTES = [
    "/",
    "/vocab/pep-3-1",
    "/vocab/pep-3-2",
    "/vocab/primary-school",
    "/vocab/middle-school",
    "/phrases",
    "/phrases/look",
    "/phrases/take",
    "/phrases/get",
    "/reading/primary-school",
    "/reading/middle-school",
    "/studio",
]

JSON_LD_RE = re.compile(
    r'<script\s+type="application/ld\+json"\s*>(.*?)<\/script>',
    re.DOTALL | re.IGNORECASE,
)
TITLE_RE = re.compile(r"<title>(.*?)</title>", re.DOTALL | re.IGNORECASE)
DESC_RE = re.compile(r'<meta\s+name="description"\s+content="([^"]+)"', re.IGNORECASE)
CANONICAL_RE = re.compile(r'<link\s+rel="canonical"\s+href="([^"]+)"', re.IGNORECASE)


def extract_json_ld_types(html_text: str, label: str, errors: list[str]) -> set[str]:
    blocks = JSON_LD_RE.findall(html_text)
    if not blocks:
        errors.append(f"{label}: missing JSON-LD script block")
        return set()
    types: set[str] = set()
    for i, raw in enumerate(blocks):
        try:
            data = json.loads(raw)
        except json.JSONDecodeError as exc:
            errors.append(f"{label}: invalid JSON-LD block #{i + 1}: {exc}")
            continue
        graph = data.get("@graph") if isinstance(data, dict) else None
        nodes = graph if isinstance(graph, list) else [data]
        for node in nodes:
            if isinstance(node, dict) and "@type" in node:
                t = node["@type"]
                if isinstance(t, list):
                    types.update(t)
                else:
                    types.add(str(t))
    return types


def main() -> int:
    errors: list[str] = []

    # 1. llms.txt & llms-full.txt
    llms_path = PUBLIC_DIR / "llms.txt"
    llms_full_path = PUBLIC_DIR / "llms-full.txt"
    llms_stats: dict[str, tuple[int, int]] = {}
    for name, path, must_contain in [
        ("llms.txt", llms_path, ["# PEP Words", "4,445", "36", "/llms-full.txt", "/vocab/pep-3-1"]),
        ("llms-full.txt", llms_full_path, ["# PEP Words", "pep-3-1", "pep-3-2", "look", "take", "get", "FAQ"]),
    ]:
        if not path.exists():
            errors.append(f"Missing public/{name}")
            continue
        text = path.read_text(encoding="utf-8")
        if len(text.strip()) < 200:
            errors.append(f"public/{name} is unexpectedly short ({len(text)} chars)")
        for marker in must_contain:
            if marker not in text:
                errors.append(f"public/{name} missing expected marker: {marker!r}")
        llms_stats[name] = (path.stat().st_size, len(text.splitlines()))

    # 2. robots.txt
    robots_path = PUBLIC_DIR / "robots.txt"
    if not robots_path.exists():
        errors.append("Missing public/robots.txt")
    else:
        robots_text = robots_path.read_text(encoding="utf-8")
        if f"Sitemap: {SITE_URL}/sitemap.xml" not in robots_text:
            errors.append("public/robots.txt missing Sitemap directive")
        if "Disallow: /" in robots_text:
            errors.append("public/robots.txt contains Disallow: /")
        for bot in REQUIRED_CRAWLERS:
            if f"User-agent: {bot}" not in robots_text:
                errors.append(f"public/robots.txt missing crawler rule: {bot}")
        if "llms.txt" not in robots_text:
            errors.append("public/robots.txt missing llms.txt reference comment")

    # 3. sitemap.xml
    sitemap_path = PUBLIC_DIR / "sitemap.xml"
    sitemap_urls: list[str] = []
    if not sitemap_path.exists():
        errors.append("Missing public/sitemap.xml")
    else:
        try:
            tree = ET.parse(sitemap_path)
            root = tree.getroot()
            ns = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}
            loc_nodes = root.findall("sm:url/sm:loc", ns)
            sitemap_urls = [n.text.strip() for n in loc_nodes if n.text]
            if len(sitemap_urls) != len(set(sitemap_urls)):
                errors.append(f"sitemap.xml contains duplicate URLs ({len(sitemap_urls)} vs {len(set(sitemap_urls))} unique)")
            url_set = set(sitemap_urls)
            for route in REQUIRED_CORE_ROUTES:
                expected = f"{SITE_URL}{route}"
                if expected not in url_set:
                    errors.append(f"sitemap.xml missing core route: {expected}")
            # Verify every /seo/ URL in sitemap exists on disk
            for u in sitemap_urls:
                if u.startswith(f"{SITE_URL}/seo/"):
                    rel = u.removeprefix(f"{SITE_URL}/")
                    target = PUBLIC_DIR / rel / "index.html"
                    if not target.exists():
                        errors.append(f"sitemap.xml dead /seo/ URL: {u} -> missing {target}")
        except ET.ParseError as exc:
            errors.append(f"sitemap.xml XML parse error: {exc}")

    # 4. index.html
    index_path = ROOT / "index.html"
    index_text = index_path.read_text(encoding="utf-8")
    if not TITLE_RE.search(index_text):
        errors.append("index.html missing <title>")
    if not DESC_RE.search(index_text):
        errors.append("index.html missing meta description")
    if not CANONICAL_RE.search(index_text):
        errors.append("index.html missing canonical link")
    if 'href="/llms.txt"' not in index_text:
        errors.append("index.html missing alternate link to /llms.txt")
    idx_types = extract_json_ld_types(index_text, "index.html", errors)
    for req_type in ["Organization", "WebSite", "WebApplication", "LearningResource", "FAQPage"]:
        if req_type not in idx_types:
            errors.append(f"index.html JSON-LD missing @type {req_type}")
    if '"SearchAction"' not in index_text:
        errors.append("index.html JSON-LD missing SearchAction")

    # 5. All generated HTML files under public/seo/
    seo_html_files = sorted(SEO_DIR.rglob("index.html")) if SEO_DIR.exists() else []
    if not seo_html_files:
        errors.append("No HTML files found under public/seo/")

    json_ld_valid_pages = 0
    schema_type_counts: dict[str, int] = {}
    for html_file in seo_html_files:
        rel = html_file.relative_to(PUBLIC_DIR).as_posix()
        expected_canonical = f"{SITE_URL}/{rel.removesuffix('index.html')}"
        text = html_file.read_text(encoding="utf-8")
        if not TITLE_RE.search(text):
            errors.append(f"{rel}: missing <title>")
        if not DESC_RE.search(text):
            errors.append(f"{rel}: missing meta description")
        cm = CANONICAL_RE.search(text)
        if not cm or cm.group(1) != expected_canonical:
            errors.append(f"{rel}: canonical mismatch (got {cm.group(1) if cm else None}, expected {expected_canonical})")
        if 'href="/#/' in text:
            errors.append(f"{rel}: contains legacy hash route href='/#/'")
        prev_err_count = len(errors)
        types = extract_json_ld_types(text, rel, errors)
        if len(errors) == prev_err_count and types:
            json_ld_valid_pages += 1
        for t in types:
            schema_type_counts[t] = schema_type_counts.get(t, 0) + 1
        for base_type in ["WebPage", "BreadcrumbList", "LearningResource"]:
            if base_type not in types:
                errors.append(f"{rel}: JSON-LD missing {base_type}")
        if rel != "seo/index.html" and not ({"DefinedTermSet", "DefinedTerm"} & types):
            errors.append(f"{rel}: JSON-LD missing DefinedTermSet or DefinedTerm")

    print("=== PEP Words SEO & GEO Audit Report ===")
    print(f"Static SEO/GEO HTML pages : {len(seo_html_files)}")
    print(f"JSON-LD valid pages       : {json_ld_valid_pages}/{len(seo_html_files)} ({(100.0 * json_ld_valid_pages / len(seo_html_files)) if seo_html_files else 0:.1f}%)")
    print(f"Schema types coverage     : {json.dumps(schema_type_counts, ensure_ascii=False)}")
    print(f"Sitemap total URLs        : {len(sitemap_urls)}")
    for name, (sz, lines) in llms_stats.items():
        print(f"public/{name:<14} : {sz:,} bytes ({lines} lines)")
    print(f"Errors                    : {len(errors)}")

    if errors:
        print("\n--- Errors ---")
        for e in errors[:30]:
            print(f"  [ERR] {e}")
        if len(errors) > 30:
            print(f"  ... and {len(errors) - 30} more")
        return 1

    print("STATUS: PASS (0 errors)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
