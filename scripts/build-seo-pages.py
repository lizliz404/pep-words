#!/usr/bin/env python3
"""Generate static SEO & GEO landing pages, llms.txt, llms-full.txt, and sitemap.xml for PEP Words.

PEP Words is a Vite SPA, while its textbook vocabulary lists and phrasal-verb
lessons are static structured knowledge. This zero-dependency script reads the
canonical data files under src/data/ and emits:
  1. Static, Answer-First semantic HTML pages under public/seo/ with Schema.org
     JSON-LD (BreadcrumbList, LearningResource, DefinedTermSet/DefinedTerm, FAQPage).
  2. public/llms.txt (concise index following llmstxt.org).
  3. public/llms-full.txt (complete AI-citable knowledge base with zero manual drift).
  4. public/sitemap.xml (tiered priority & changefreq, deduplicated canonical URLs).
"""

from __future__ import annotations

import html
import json
import re
import shutil
from collections import defaultdict
from dataclasses import dataclass
from datetime import date
from pathlib import Path
from typing import Any
from urllib.parse import quote

ROOT = Path(__file__).resolve().parents[1]
PUBLIC_DIR = ROOT / "public"
SEO_DIR = PUBLIC_DIR / "seo"
DATA_DIR = ROOT / "src" / "data"
PHRASE_PACKS_DIR = DATA_DIR / "phrase-packs" / "packs"
SITE_URL = "https://pep-words.lizliz.xyz"
OG_IMAGE = f"{SITE_URL}/pep-words-screenshot.png"
MAX_WORD_PAGES_LARGE_DATASET = 240
SITEMAP_LASTMOD = date.today().isoformat()
BT = chr(96)


@dataclass(frozen=True)
class Dataset:
    key: str
    path_slug: str
    title: str
    short_title: str
    edition: str
    grade_level: str
    group_kind: str  # "unit" | "letter"
    json_path: str
    app_route: str
    reading_route: str | None
    max_word_pages: int | None  # None = generate all words


DATASETS: list[Dataset] = [
    Dataset(
        key="pep_3_1",
        path_slug="pep-3-1",
        title="2024 新课标人教版 PEP 三年级上册英语单词表",
        short_title="2024 新三上单词",
        edition="2024 新课标人教版 PEP（三年级起点）",
        grade_level="小学三年级上册",
        group_kind="unit",
        json_path="pep2024/pep-3-1.json",
        app_route="/vocab/pep-3-1",
        reading_route=None,
        max_word_pages=None,
    ),
    Dataset(
        key="pep_3_2",
        path_slug="pep-3-2",
        title="2024 新课标人教版 PEP 三年级下册英语单词表",
        short_title="2024 新三下单词",
        edition="2024 新课标人教版 PEP（三年级起点）",
        grade_level="小学三年级下册",
        group_kind="unit",
        json_path="pep2024/pep-3-2.json",
        app_route="/vocab/pep-3-2",
        reading_route=None,
        max_word_pages=None,
    ),
    Dataset(
        key="primary_school",
        path_slug="primary-school",
        title="人教版 PEP 小学英语单词表（3–6 年级全册）",
        short_title="小学英语单词",
        edition="人教版 PEP 小学英语（3–6 年级）",
        grade_level="小学 3–6 年级",
        group_kind="letter",
        json_path="primary_school.json",
        app_route="/vocab/primary-school",
        reading_route="/reading/primary-school",
        max_word_pages=MAX_WORD_PAGES_LARGE_DATASET,
    ),
    Dataset(
        key="middle_school",
        path_slug="middle-school",
        title="人教版 PEP 初中英语单词表（7–9 年级全册）",
        short_title="初中英语单词",
        edition="人教版 PEP 初中英语（7–9 年级）",
        grade_level="初中 7–9 年级",
        group_kind="letter",
        json_path="middle_school.json",
        app_route="/vocab/middle-school",
        reading_route="/reading/middle-school",
        max_word_pages=MAX_WORD_PAGES_LARGE_DATASET,
    ),
]

PHRASE_PACK_IDS = ["look", "take", "get"]

CORE_SPA_ROUTES: list[tuple[str, str, str, str]] = [
    ("/", "1.0", "weekly", "PEP Words 首页：全站瞬时查词、短语课与教材词库入口"),
    ("/vocab/pep-3-1", "0.9", "weekly", "2024 新课标人教版 PEP 三年级上册交互词库与单元测试"),
    ("/vocab/pep-3-2", "0.9", "weekly", "2024 新课标人教版 PEP 三年级下册交互词库与单元测试"),
    ("/vocab/primary-school", "0.9", "weekly", "人教版 PEP 小学全册交互词库、翻卡复习与选择题测试"),
    ("/vocab/middle-school", "0.9", "weekly", "人教版 PEP 初中全册交互词库、翻卡复习与选择题测试"),
    ("/phrases", "0.9", "weekly", "中小学高频英语动词短语视觉课总览（look / take / get）"),
    ("/phrases/look", "0.9", "weekly", "look 系列 12 组高频动词短语视觉课与 A4 打印"),
    ("/phrases/take", "0.9", "weekly", "take 系列 12 组高频动词短语视觉课与 A4 打印"),
    ("/phrases/get", "0.9", "weekly", "get 系列 12 组高频动词短语视觉课与 A4 打印"),
    ("/reading/primary-school", "0.85", "monthly", "人教版 PEP 小学英语单词汇总原文（3–6 年级）"),
    ("/reading/middle-school", "0.85", "monthly", "人教版 PEP 初中英语单词汇总原文（A–Z）"),
    ("/studio", "0.85", "monthly", "自建闪卡工坊：粘贴词表生成可朗读、可链接分享的闪卡"),
]

CSS = """
:root{color-scheme:light;--bg:#f4efe6;--surface:#fbf8f2;--ink:#1c1917;--muted:#5e564d;--line:#dcd3c4;--accent:#3d5366;--soft:#ece4d6}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font-family:"Inter","Noto Sans SC",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;line-height:1.75;font-size:16px}
.wrap{width:min(980px,calc(100% - 32px));margin:0 auto;padding:36px 0 64px}
a{color:var(--accent);text-decoration:none}
a:hover{text-decoration:underline}
.crumb{font-size:14px;color:var(--muted);margin-bottom:20px;display:flex;flex-wrap:wrap;gap:6px;align-items:center}
header{padding-bottom:24px;border-bottom:1px solid var(--line)}
h1{font-family:"Newsreader","Noto Serif SC",Georgia,serif;font-size:clamp(28px,4.5vw,44px);line-height:1.18;margin:0 0 12px;font-weight:600;letter-spacing:-0.01em}
h2{font-family:"Newsreader","Noto Serif SC",Georgia,serif;font-size:22px;margin:0 0 14px;font-weight:600}
p{margin:0 0 12px}
.answer-box{margin:16px 0 20px;padding:16px 18px;background:var(--surface);border-left:3px solid var(--ink);border-radius:0 8px 8px 0;font-size:15.5px;color:var(--ink)}
.answer-box strong{font-weight:600}
.actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}
.btn{display:inline-flex;align-items:center;border:1px solid var(--line);border-radius:999px;padding:8px 16px;color:var(--ink);background:var(--surface);font-size:14px;font-weight:500}
.btn.primary{background:var(--ink);color:#fff;border-color:var(--ink)}
.btn:hover{text-decoration:none;opacity:.9}
section{margin-top:36px}
.pills{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0}
.pills a{border:1px solid var(--line);border-radius:999px;padding:5px 12px;background:var(--surface);color:var(--ink);font-size:14px}
.pills a.active{background:var(--ink);color:#fff;border-color:var(--ink)}
.facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px 24px;margin:16px 0;padding:16px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.facts dt{font-size:13px;color:var(--muted);margin:0}
.facts dd{margin:4px 0 0;font-weight:500;font-size:15px}
.table-wrap{overflow-x:auto;margin-top:12px}
table{width:100%;border-collapse:collapse;font-size:15px;background:var(--surface)}
th,td{text-align:left;padding:10px 12px;border-bottom:1px solid var(--line);vertical-align:top}
th{font-size:13px;font-weight:600;color:var(--muted);background:var(--soft)}
.ipa{font-family:"Noto Sans","Segoe UI",sans-serif;color:var(--muted);font-size:14px;white-space:nowrap}
.word-cell{font-weight:600;white-space:nowrap}
.pos-cell{color:var(--muted);font-size:13.5px;white-space:nowrap}
.ex-cell{color:var(--muted);font-size:13.5px}
.faq details{border-bottom:1px solid var(--line);padding:12px 0}
.faq summary{cursor:pointer;font-weight:600;font-size:15.5px}
.faq p{margin:8px 0 0;color:var(--muted);font-size:15px}
.pager{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-top:28px;padding-top:18px;border-top:1px solid var(--line);font-size:14.5px}
footer{margin-top:48px;padding-top:18px;border-top:1px solid var(--line);color:var(--muted);font-size:13px;line-height:1.9}
.foot-links{display:flex;flex-wrap:wrap;gap:2px 28px}
.foot-links>span{display:inline-flex;flex-wrap:wrap;gap:0 12px}
.foot-links a{color:var(--muted)}
.foot-links a:hover{color:var(--ink)}
.foot-label{opacity:.75}
.foot-site{margin:14px 0 0}
.foot-site a{color:var(--muted);text-decoration:underline;text-underline-offset:3px}
code{background:var(--soft);padding:2px 6px;border-radius:4px;font-size:13.5px}
""".strip()


def esc(value: object) -> str:
    return html.escape(str(value or ""), quote=True)


def json_ld_script(graph: list[dict[str, Any]]) -> str:
    payload = json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False)
    payload = payload.replace("</", "<\\/")
    return f'<script type="application/ld+json">{payload}</script>'


def slugify_word(word: str) -> str:
    slug = word.strip().lower().replace("'", "")
    slug = re.sub(r"[^a-z0-9]+", "-", slug).strip("-")
    return slug or "word"


def slugify_group(group: str, group_kind: str) -> str:
    raw = group.strip().lower()
    if group_kind == "unit":
        slug = re.sub(r"[^a-z0-9]+", "-", raw).strip("-")
        return slug or "unit"
    slug = re.sub(r"[^a-z0-9]+", "-", raw).strip("-")
    return f"letter-{slug or 'other'}"


def display_group(group: str) -> str:
    return "其他" if group == "#" else group


def format_ipa(phonetic: str) -> str:
    text = (phonetic or "").strip()
    if not text:
        return ""
    if not (text.startswith("/") and text.endswith("/")):
        return f"/{text}/"
    return text


def breadcrumb_schema(items: list[tuple[str, str]]) -> dict[str, Any]:
    return {
        "@type": "BreadcrumbList",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": idx,
                "name": name,
                "item": url,
            }
            for idx, (name, url) in enumerate(items, start=1)
        ],
    }


def faq_schema(items: list[tuple[str, str]]) -> dict[str, Any]:
    return {
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": q,
                "acceptedAnswer": {"@type": "Answer", "text": a},
            }
            for q, a in items
        ],
    }


def render_faq_section(items: list[tuple[str, str]], heading: str = "常见问题") -> str:
    details = "".join(
        f"<details><summary>{esc(q)}</summary><p>{esc(a)}</p></details>"
        for q, a in items
    )
    return f'<section class="faq"><h2>{esc(heading)}</h2>{details}</section>'


def page_shell(
    *,
    title: str,
    description: str,
    canonical: str,
    body: str,
    extra_json_ld: list[dict[str, Any]] | None = None,
) -> str:
    graph: list[dict[str, Any]] = [
        {
            "@type": "Organization",
            "@id": f"{SITE_URL}/#organization",
            "name": "PEP Words",
            "url": f"{SITE_URL}/",
            "logo": f"{SITE_URL}/pep-words-logo.svg",
            "sameAs": ["https://lizliz.xyz/"],
            "founder": {"@type": "Person", "name": "Liz", "url": "https://lizliz.xyz/"},
        },
        {
            "@type": "WebPage",
            "name": title,
            "url": canonical,
            "description": description,
            "isPartOf": {"@type": "WebSite", "name": "PEP Words", "url": f"{SITE_URL}/"},
            "inLanguage": "zh-CN",
            "dateModified": SITEMAP_LASTMOD,
        }
    ]
    if extra_json_ld:
        graph.extend(extra_json_ld)
    return f"""<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>{esc(title)}</title>
    <meta name="description" content="{esc(description)}" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
    <meta name="theme-color" content="#f4efe6" />
    <link rel="canonical" href="{esc(canonical)}" />
    <link rel="alternate" type="text/plain" href="/llms.txt" title="LLMs.txt" />
    <link rel="alternate" type="text/plain" href="/llms-full.txt" title="LLMs Full Knowledge Base" />
    <link rel="icon" href="/pep-words-logo.svg" type="image/svg+xml" />
    <link rel="apple-touch-icon" href="/pep-words-logo.svg" />
    <meta property="og:type" content="article" />
    <meta property="og:site_name" content="PEP Words" />
    <meta property="og:title" content="{esc(title)}" />
    <meta property="og:description" content="{esc(description)}" />
    <meta property="og:url" content="{esc(canonical)}" />
    <meta property="og:image" content="{esc(OG_IMAGE)}" />
    <meta property="og:locale" content="zh_CN" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="{esc(title)}" />
    <meta name="twitter:description" content="{esc(description)}" />
    <meta name="twitter:image" content="{esc(OG_IMAGE)}" />
    <style>{CSS}</style>
    {json_ld_script(graph)}
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-TXVLTJJ878"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){{dataLayer.push(arguments);}}
      gtag('js', new Date());
      gtag('config', 'G-TXVLTJJ878');
    </script>
  </head>
  <body>
    <main class="wrap">
      {body}
      <footer>
        <nav class="foot-links" aria-label="站内链接">
          <span><span class="foot-label">词表</span> <a href="/vocab/pep-3-1">新版三上</a> <a href="/vocab/pep-3-2">新版三下</a> <a href="/vocab/primary-school">小学全册</a> <a href="/vocab/middle-school">初中全册</a></span>
          <span><span class="foot-label">短语</span> <a href="/phrases/look">look</a> <a href="/phrases/take">take</a> <a href="/phrases/get">get</a></span>
          <span><span class="foot-label">原文</span> <a href="/reading/primary-school">小学词表原文</a> <a href="/reading/middle-school">初中词表原文</a> <a href="/studio">自建闪卡</a></span>
          <span><span class="foot-label">索引</span> <a href="/">首页</a> <a href="/seo/">词表总览</a> <a href="/seo/phrases/">短语专题</a> <a href="/llms.txt">llms.txt</a> <a href="/sitemap.xml">sitemap.xml</a></span>
        </nav>
        <p class="foot-site">Website — <a href="https://lizliz.xyz/" rel="noopener">lizliz.xyz</a></p>
      </footer>
    </main>
  </body>
</html>
"""


def write_page(
    relative_path: str,
    html_text: str,
    seo_urls: list[tuple[str, str, str]],
    *,
    priority: str,
    changefreq: str,
) -> None:
    path = PUBLIC_DIR / relative_path
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(html_text, encoding="utf-8")
    url = f"{SITE_URL}/{relative_path.removesuffix('index.html')}"
    seo_urls.append((url, priority, changefreq))


def load_words(dataset: Dataset) -> list[dict[str, Any]]:
    words = json.loads((DATA_DIR / dataset.json_path).read_text(encoding="utf-8"))
    if dataset.group_kind == "unit":
        # Preserve textbook unit and word order
        return words
    return sorted(words, key=lambda item: (item.get("letter") or "#", (item.get("word") or "").lower()))


def load_unit_sentences() -> dict[str, list[dict[str, str]]]:
    path = DATA_DIR / "pep2024" / "unit-sentences.json"
    if not path.exists():
        return {}
    return json.loads(path.read_text(encoding="utf-8"))


def _extract_ts_string(block: str, key: str) -> str:
    m = re.search(rf'\b{re.escape(key)}\s*:\s*"((?:\\.|[^"\\])*)"', block)
    if not m:
        return ""
    return json.loads(f'"{m.group(1)}"')


def _extract_ts_string_array(block: str, key: str) -> list[str]:
    m = re.search(rf'\b{re.escape(key)}\s*:\s*\[([^\]]*)\]', block)
    if not m:
        return []
    return [json.loads(f'"{s}"') for s in re.findall(r'"((?:\\.|[^"\\])*)"', m.group(1))]


def parse_phrase_pack(pack_id: str) -> dict[str, Any]:
    """Parse canonical phrase pack TypeScript module under src/data/phrase-packs/packs/."""
    text = (PHRASE_PACKS_DIR / f"{pack_id}.ts").read_text(encoding="utf-8")
    cards_idx = text.find("cards: [")
    header_block = text[:cards_idx] if cards_idx != -1 else text
    rec_idx = text.find("recognitionNote:")
    cards_block = text[cards_idx:rec_idx] if (cards_idx != -1 and rec_idx != -1) else text[cards_idx:]
    rec_block = text[rec_idx:] if rec_idx != -1 else ""

    cards: list[dict[str, Any]] = []
    # Each card object starts with '{' followed by id: "..."
    card_chunks = re.split(r'(?=\{\s*\n\s*id:\s*")', cards_block)
    for chunk in card_chunks:
        cid = _extract_ts_string(chunk, "id")
        word = _extract_ts_string(chunk, "word")
        if not cid or not word:
            continue
        cards.append(
            {
                "id": cid,
                "word": word,
                "ipa": _extract_ts_string(chunk, "ipa"),
                "zh": _extract_ts_string(chunk, "zh"),
                "tip": _extract_ts_string(chunk, "tip"),
                "scene": _extract_ts_string(chunk, "scene"),
                "grade": _extract_ts_string(chunk, "grade"),
                "tags": _extract_ts_string_array(chunk, "tags"),
            }
        )

    recognition_note: dict[str, Any] | None = None
    if rec_block:
        rec_word = _extract_ts_string(rec_block, "word")
        if rec_word:
            recognition_note = {
                "labelZh": _extract_ts_string(rec_block, "labelZh"),
                "word": rec_word,
                "phonetic": _extract_ts_string(rec_block, "phonetic"),
                "meaning": _extract_ts_string(rec_block, "meaning"),
                "exampleEn": _extract_ts_string(rec_block, "exampleEn"),
                "exampleCn": _extract_ts_string(rec_block, "exampleCn"),
                "grade": _extract_ts_string(rec_block, "grade"),
            }

    return {
        "id": pack_id,
        "headword": _extract_ts_string(header_block, "headword") or pack_id,
        "tabZh": _extract_ts_string(header_block, "tabZh") or pack_id,
        "subtitleZh": _extract_ts_string(header_block, "subtitleZh"),
        "subtitleEn": _extract_ts_string(header_block, "subtitleEn"),
        "cards": cards,
        "recognitionNote": recognition_note,
    }


def grade_label_zh(grade: str) -> str:
    return {
        "primary": "小学核心",
        "middle": "初中核心",
        "extension": "拓展辨认",
    }.get(grade, grade or "中小学")


def word_table_html(
    words: list[dict[str, Any]],
    dataset: Dataset,
    slug_map: dict[int, str],
    *,
    show_examples: bool = False,
) -> str:
    ex_th = "<th>例句</th>" if show_examples else ""
    rows: list[str] = []
    for idx, w in enumerate(words):
        word_text = w.get("word") or ""
        q_url = f"{dataset.app_route}?q={quote(word_text)}"
        if idx in slug_map:
            word_cell = f'<a href="/seo/{dataset.path_slug}/word/{slug_map[idx]}/">{esc(word_text)}</a>'
        else:
            word_cell = f'<a href="{esc(q_url)}">{esc(word_text)}</a>'
        ipa = format_ipa(w.get("phonetic") or "")
        pos = w.get("pos") or ""
        meaning = w.get("meaning") or ""
        ex_td = ""
        if show_examples:
            ex_en = w.get("exampleEn") or ""
            ex_cn = w.get("exampleCn") or ""
            ex_text = f"{esc(ex_en)}<br>{esc(ex_cn)}" if (ex_en and ex_cn) else esc(ex_en or ex_cn)
            ex_td = f'<td class="ex-cell">{ex_text}</td>'
        rows.append(
            f"<tr>"
            f'<td class="word-cell">{word_cell}</td>'
            f'<td class="ipa">{esc(ipa)}</td>'
            f'<td class="pos-cell">{esc(pos)}</td>'
            f"<td>{esc(meaning)}</td>"
            f"{ex_td}"
            f"</tr>"
        )
    return (
        '<div class="table-wrap"><table>'
        f"<thead><tr><th>单词</th><th>音标 (IPA)</th><th>词性</th><th>中文释义</th>{ex_th}</tr></thead>"
        f"<tbody>{''.join(rows)}</tbody>"
        "</table></div>"
    )


def defined_term_nodes(
    words: list[dict[str, Any]],
    dataset: Dataset,
    term_set_url: str,
    slug_map: dict[int, str],
    limit: int = 40,
) -> list[dict[str, Any]]:
    nodes: list[dict[str, Any]] = []
    for idx, w in enumerate(words[:limit]):
        word_text = w.get("word") or ""
        ipa = format_ipa(w.get("phonetic") or "")
        pos = w.get("pos") or ""
        meaning = w.get("meaning") or ""
        desc_parts = [p for p in [ipa, pos, meaning] if p]
        node: dict[str, Any] = {
            "@type": "DefinedTerm",
            "name": word_text,
            "description": " ".join(desc_parts),
            "inDefinedTermSet": term_set_url,
        }
        if idx in slug_map:
            node["url"] = f"{SITE_URL}/seo/{dataset.path_slug}/word/{slug_map[idx]}/"
        nodes.append(node)
    return nodes


def build_dataset_pages(
    dataset: Dataset,
    words: list[dict[str, Any]],
    unit_sentences: dict[str, list[dict[str, str]]],
    seo_urls: list[tuple[str, str, str]],
) -> dict[str, Any]:
    groups_order: list[str] = []
    by_group: dict[str, list[tuple[int, dict[str, Any]]]] = defaultdict(list)
    for idx, w in enumerate(words):
        g = w.get("letter") or "#"
        if g not in by_group:
            groups_order.append(g)
        by_group[g].append((idx, w))

    if dataset.group_kind == "letter":
        groups_order = sorted(groups_order)

    max_words = len(words) if dataset.max_word_pages is None else min(len(words), dataset.max_word_pages)
    seen_slugs: set[str] = set()
    slug_map: dict[int, str] = {}
    word_entries_to_build: list[tuple[int, str, dict[str, Any]]] = []
    for idx in range(max_words):
        w = words[idx]
        base_slug = slugify_word(w.get("word") or "")
        slug = base_slug
        counter = 2
        while slug in seen_slugs:
            slug = f"{base_slug}-{counter}"
            counter += 1
        seen_slugs.add(slug)
        slug_map[idx] = slug
        word_entries_to_build.append((idx, slug, w))

    has_examples = dataset.group_kind == "unit"
    group_unit_label = "单元" if dataset.group_kind == "unit" else "首字母分组"
    track_canonical = f"{SITE_URL}/seo/{dataset.path_slug}/"

    group_pills = "".join(
        f'<a href="{slugify_group(g, dataset.group_kind)}/">{esc(display_group(g))}（{len(by_group[g])}）</a>'
        for g in groups_order
    )
    sibling_links = "".join(
        f'<a href="/seo/{d.path_slug}/">{esc(d.short_title)}</a>'
        for d in DATASETS
        if d.key != dataset.key
    )
    reading_btn = (
        f'<a class="btn" href="{esc(dataset.reading_route)}">阅读教材原文词表</a>'
        if dataset.reading_route
        else ""
    )

    track_faq_items = [
        (
            f"{dataset.title}一共有多少个单词？",
            f"共收录 {len(words)} 个教材词条，分为 {len(groups_order)} 个{group_unit_label}，词条均配有中文释义与音标/词性信息。",
        ),
        (
            f"如何在 PEP Words 中高效复习{dataset.short_title}？",
            f"可进入交互学习页（{dataset.app_route}），支持中英文与拼写容错查词、点击朗读、按单元/字母筛选、翻卡记忆、选择题测验及收藏导出 CSV。",
        ),
        (
            f"{dataset.short_title}适合哪个学段使用？",
            f"对应{dataset.edition}，适合{dataset.grade_level}学生、家长听写及英语教师备课检索。",
        ),
    ]

    sample_words = words[:30]
    sample_slug_map = {i: slug_map[i] for i in range(min(30, len(words))) if i in slug_map}

    track_body = f"""
<nav class="crumb" aria-label="面包屑导航">
  <a href="/">PEP Words</a> / <a href="/seo/">词表总览</a> / <span>{esc(dataset.short_title)}</span>
</nav>
<header>
  <h1>{esc(dataset.title)}</h1>
  <div class="answer-box">
    <strong>核心事实：</strong>本词表对应<strong>{esc(dataset.edition)}</strong>，共收录 <strong>{len(words)}</strong> 个词条、涵盖 <strong>{len(groups_order)}</strong> 个{group_unit_label}，免费开放浏览器端查词、朗读、翻卡与测验。
  </div>
  <div class="actions">
    <a class="btn primary" href="{esc(dataset.app_route)}">进入交互词库与测试</a>
    {reading_btn}
    <a class="btn" href="/seo/phrases/">高频动词短语课</a>
  </div>
</header>
<section aria-label="词表元数据">
  <dl class="facts">
    <div><dt>教材版本</dt><dd>{esc(dataset.edition)}</dd></div>
    <div><dt>适用学段</dt><dd>{esc(dataset.grade_level)}</dd></div>
    <div><dt>精确词条数</dt><dd>{len(words)} 词</dd></div>
    <div><dt>结构分组</dt><dd>{len(groups_order)} 个{group_unit_label}</dd></div>
  </dl>
</section>
<section>
  <h2>按{group_unit_label}浏览全部词条</h2>
  <nav class="pills" aria-label="{group_unit_label}导航">{group_pills}</nav>
</section>
<section>
  <h2>核心词表示例（前 {len(sample_words)} 词）</h2>
  {word_table_html(sample_words, dataset, sample_slug_map, show_examples=has_examples)}
</section>
{render_faq_section(track_faq_items)}
<section>
  <h2>切换其他 PEP 词库</h2>
  <nav class="pills" aria-label="其他词库">{sibling_links}<a href="/seo/phrases/">高频动词短语（36 组）</a></nav>
</section>
"""
    track_extra_ld = [
        breadcrumb_schema(
            [
                ("PEP Words", f"{SITE_URL}/"),
                ("可索引词表", f"{SITE_URL}/seo/"),
                (dataset.short_title, track_canonical),
            ]
        ),
        {
            "@type": "LearningResource",
            "name": dataset.title,
            "url": track_canonical,
            "educationalLevel": dataset.grade_level,
            "learningResourceType": "Vocabulary list",
            "inLanguage": ["zh-CN", "en"],
            "isAccessibleForFree": True,
            "teaches": f"{dataset.edition}全部 {len(words)} 个英语核心词条",
        },
        {
            "@type": "DefinedTermSet",
            "@id": f"{track_canonical}#termset",
            "name": dataset.title,
            "url": track_canonical,
            "description": f"{dataset.edition}完整词表，共 {len(words)} 词。",
            "inLanguage": ["zh-CN", "en"],
            "hasDefinedTerm": defined_term_nodes(words, dataset, track_canonical, slug_map, limit=30),
        },
        faq_schema(track_faq_items),
    ]
    write_page(
        f"seo/{dataset.path_slug}/index.html",
        page_shell(
            title=f"{dataset.title}（共 {len(words)} 词）｜PEP Words",
            description=f"{dataset.title}，共收录 {len(words)} 个词条、{len(groups_order)} 个{group_unit_label}，含音标、词性与中文释义，支持在 PEP Words 免费朗读、翻卡复习与测验。",
            canonical=track_canonical,
            body=track_body,
            extra_json_ld=track_extra_ld,
        ),
        seo_urls,
        priority="0.85",
        changefreq="weekly",
    )

    group_stats: list[dict[str, Any]] = []
    for g_idx, g in enumerate(groups_order):
        entries = by_group[g]
        g_words = [w for _, w in entries]
        g_slug_map = {local_i: slug_map[orig_i] for local_i, (orig_i, _) in enumerate(entries) if orig_i in slug_map}
        g_slug = slugify_group(g, dataset.group_kind)
        g_name = display_group(g)
        g_canonical = f"{SITE_URL}/seo/{dataset.path_slug}/{g_slug}/"

        sentences_html = ""
        unit_id = g_words[0].get("unitId") if g_words else None
        unit_sents = unit_sentences.get(unit_id, []) if unit_id else []
        if unit_sents:
            sent_rows = "".join(
                f"<tr><td>{esc(s.get('en'))}</td><td>{esc(s.get('cn'))}</td></tr>"
                for s in unit_sents
            )
            sentences_html = (
                f"<section><h2>{esc(g_name)} 课文核心例句（{len(unit_sents)} 句）</h2>"
                f'<div class="table-wrap"><table><thead><tr><th>英文例句</th><th>中文翻译</th></tr></thead>'
                f"<tbody>{sent_rows}</tbody></table></div></section>"
            )

        prev_link = (
            f'<a href="../{slugify_group(groups_order[g_idx - 1], dataset.group_kind)}/">← 上一{group_unit_label}：{esc(display_group(groups_order[g_idx - 1]))}</a>'
            if g_idx > 0
            else f'<a href="../">← 返回{esc(dataset.short_title)}总览</a>'
        )
        next_link = (
            f'<a href="../{slugify_group(groups_order[g_idx + 1], dataset.group_kind)}/">下一{group_unit_label}：{esc(display_group(groups_order[g_idx + 1]))} →</a>'
            if g_idx + 1 < len(groups_order)
            else f'<a href="{esc(dataset.app_route)}">前往交互学习工具 →</a>'
        )

        g_extra_ld: list[dict[str, Any]] = [
            breadcrumb_schema(
                [
                    ("PEP Words", f"{SITE_URL}/"),
                    ("可索引词表", f"{SITE_URL}/seo/"),
                    (dataset.short_title, track_canonical),
                    (g_name, g_canonical),
                ]
            ),
            {
                "@type": "LearningResource",
                "name": f"{dataset.short_title} {g_name} 词表",
                "url": g_canonical,
                "educationalLevel": dataset.grade_level,
                "learningResourceType": "Vocabulary list",
                "inLanguage": ["zh-CN", "en"],
                "isAccessibleForFree": True,
            },
            {
                "@type": "DefinedTermSet",
                "@id": f"{g_canonical}#termset",
                "name": f"{dataset.title} · {g_name}",
                "url": g_canonical,
                "description": f"{dataset.title} {g_name} 词条清单，共 {len(g_words)} 词。",
                "inLanguage": ["zh-CN", "en"],
                "hasDefinedTerm": defined_term_nodes(g_words, dataset, g_canonical, g_slug_map, limit=60),
            },
        ]

        g_faq_html = ""
        if dataset.group_kind == "unit":
            unit_preview = "、".join(w.get("word") or "" for w in g_words[:8])
            u_faq = [
                (
                    f"{dataset.short_title} {g_name} 有哪些单词？",
                    f"{dataset.title} {g_name} 共收录 {len(g_words)} 个单词，包含 {unit_preview} 等，并附带 {len(unit_sents)} 条单元例句。",
                ),
                (
                    f"如何在线听读和测试 {dataset.short_title} {g_name}？",
                    f"点击上方「进入交互词库」或在 PEP Words 首页直接搜索「{'三上' if dataset.key == 'pep_3_1' else '三下'} U{g_idx + 1}」，即可按课本原序听读与测验。",
                ),
            ]
            g_extra_ld.append(faq_schema(u_faq))
            g_faq_html = render_faq_section(u_faq)

        app_jump = (
            f"{dataset.app_route}?unit={quote(g)}"
            if dataset.group_kind == "unit"
            else f"{dataset.app_route}?letter={quote(g)}"
        )
        same_grade_pills = "".join(
            (
                f'<a class="active" href="../{slugify_group(other, dataset.group_kind)}/" aria-current="page">{esc(display_group(other))}</a>'
                if other == g
                else f'<a href="../{slugify_group(other, dataset.group_kind)}/">{esc(display_group(other))}</a>'
            )
            for other in groups_order
        )

        g_body = f"""
<nav class="crumb" aria-label="面包屑导航">
  <a href="/">PEP Words</a> / <a href="/seo/">词表总览</a> / <a href="../">{esc(dataset.short_title)}</a> / <span>{esc(g_name)}</span>
</nav>
<header>
  <h1>{esc(dataset.short_title)} · {esc(g_name)} 词表</h1>
  <div class="answer-box">
    <strong>核心事实：</strong>本页完整列出<strong>{esc(dataset.title)}</strong>中 <strong>{esc(g_name)}</strong> 的全部 <strong>{len(g_words)}</strong> 个词条{f'与 {len(unit_sents)} 条课文例句' if unit_sents else ''}，均含音标、词性与中文释义。
  </div>
  <div class="actions">
    <a class="btn primary" href="{esc(app_jump)}">在交互词库中练习 {esc(g_name)}</a>
    <a class="btn" href="../">返回{esc(dataset.short_title)}总览</a>
  </div>
</header>
<section>
  <h2>{esc(g_name)} 全部词条（{len(g_words)} 词）</h2>
  {word_table_html(g_words, dataset, g_slug_map, show_examples=has_examples)}
</section>
{sentences_html}
<nav class="pager" aria-label="相邻分页">{prev_link}{next_link}</nav>
<section>
  <h2>{esc(dataset.short_title)}全部{group_unit_label}</h2>
  <nav class="pills" aria-label="同册{group_unit_label}">{same_grade_pills}</nav>
</section>
<section>
  <h2>相关动词短语</h2>
  <nav class="pills" aria-label="相关动词短语"><a href="/seo/phrases/look/">look 短语</a><a href="/seo/phrases/take/">take 短语</a><a href="/seo/phrases/get/">get 短语</a><a href="{esc(dataset.app_route)}">打开{esc(dataset.short_title)}交互词库</a><a href="/">返回首页</a></nav>
</section>
{g_faq_html}
"""
        write_page(
            f"seo/{dataset.path_slug}/{g_slug}/index.html",
            page_shell(
                title=f"{dataset.short_title} {g_name} 词表（{len(g_words)} 词）｜PEP Words",
                description=f"{dataset.title} {g_name} 完整词表，共 {len(g_words)} 个英语词条，含国际音标、词性、中文释义{f'与 {len(unit_sents)} 条单元例句' if unit_sents else ''}。",
                canonical=g_canonical,
                body=g_body,
                extra_json_ld=g_extra_ld,
            ),
            seo_urls,
            priority="0.75",
            changefreq="monthly",
        )
        group_stats.append(
            {
                "group": g,
                "display": g_name,
                "slug": g_slug,
                "count": len(g_words),
                "url": g_canonical,
                "words": g_words,
                "sentences": unit_sents,
            }
        )

    for list_pos, (orig_idx, slug, w) in enumerate(word_entries_to_build):
        word_text = w.get("word") or ""
        meaning = w.get("meaning") or ""
        ipa = format_ipa(w.get("phonetic") or "")
        pos = w.get("pos") or ""
        g = w.get("letter") or "#"
        g_slug = slugify_group(g, dataset.group_kind)
        g_name = display_group(g)
        w_canonical = f"{SITE_URL}/seo/{dataset.path_slug}/word/{slug}/"
        q_url = f"{dataset.app_route}?q={quote(word_text)}"

        prev_w = (
            f'<a href="../{word_entries_to_build[list_pos - 1][1]}/">← 上一词：{esc(word_entries_to_build[list_pos - 1][2].get("word"))}</a>'
            if list_pos > 0
            else f'<a href="../../{g_slug}/">← 返回 {esc(g_name)} 词表</a>'
        )
        next_w = (
            f'<a href="../{word_entries_to_build[list_pos + 1][1]}/">下一词：{esc(word_entries_to_build[list_pos + 1][2].get("word"))} →</a>'
            if list_pos + 1 < len(word_entries_to_build)
            else f'<a href="../../{g_slug}/">查看 {esc(g_name)} 全部词条 →</a>'
        )

        ex_dl = ""
        if w.get("exampleEn"):
            ex_text = f"{esc(w.get('exampleEn'))}" + (f"（{esc(w.get('exampleCn'))}）" if w.get("exampleCn") else "")
            ex_dl = f"<div><dt>教材例句</dt><dd>{ex_text}</dd></div>"

        ipa_inline = f"（音标 {ipa}）" if ipa else ""
        pos_inline = f"词性为 {pos}，" if pos else ""

        w_body = f"""
<nav class="crumb" aria-label="面包屑导航">
  <a href="/">PEP Words</a> / <a href="/seo/">词表总览</a> / <a href="../../">{esc(dataset.short_title)}</a> / <a href="../../{g_slug}/">{esc(g_name)}</a> / <span>{esc(word_text)}</span>
</nav>
<header>
  <h1>{esc(word_text)} 是什么意思？</h1>
  <div class="answer-box">
    <strong>直接释义：</strong>在<strong>{esc(dataset.edition)}</strong>（{esc(g_name)}）中，<strong>{esc(word_text)}</strong>{esc(ipa_inline)}{esc(pos_inline)}中文意思是<strong>「{esc(meaning)}」</strong>。
  </div>
  <div class="actions">
    <a class="btn primary" href="{esc(q_url)}">在 PEP Words 中听读与练习 {esc(word_text)}</a>
    <a class="btn" href="../../{g_slug}/">查看所属 {esc(g_name)} 全部词条</a>
  </div>
</header>
<section aria-label="词条详情">
  <h2>词条信息</h2>
  <dl class="facts">
    <div><dt>英文词头</dt><dd>{esc(word_text)}</dd></div>
    <div><dt>国际音标 (IPA)</dt><dd class="ipa">{esc(ipa or "—")}</dd></div>
    <div><dt>词性</dt><dd>{esc(pos or "—")}</dd></div>
    <div><dt>中文释义</dt><dd>{esc(meaning)}</dd></div>
    <div><dt>所属教材与分组</dt><dd><a href="../../">{esc(dataset.edition)}</a> · <a href="../../{g_slug}/">{esc(g_name)}</a></dd></div>
    {ex_dl}
  </dl>
</section>
<nav class="pager" aria-label="相邻词条">{prev_w}{next_w}</nav>
<section>
  <h2>相关动词短语</h2>
  <nav class="pills" aria-label="相关动词短语"><a href="/seo/phrases/look/">look 短语</a><a href="/seo/phrases/take/">take 短语</a><a href="/seo/phrases/get/">get 短语</a><a href="{esc(dataset.app_route)}">{esc(dataset.short_title)}交互词库</a><a href="/">返回首页</a></nav>
</section>
"""
        w_extra_ld = [
            breadcrumb_schema(
                [
                    ("PEP Words", f"{SITE_URL}/"),
                    ("可索引词表", f"{SITE_URL}/seo/"),
                    (dataset.short_title, track_canonical),
                    (g_name, f"{SITE_URL}/seo/{dataset.path_slug}/{g_slug}/"),
                    (word_text, w_canonical),
                ]
            ),
            {
                "@type": "LearningResource",
                "name": f"{word_text}（{meaning}）— {dataset.short_title}",
                "url": w_canonical,
                "educationalLevel": dataset.grade_level,
                "learningResourceType": "Vocabulary entry",
                "inLanguage": ["zh-CN", "en"],
                "isAccessibleForFree": True,
            },
            {
                "@type": "DefinedTerm",
                "name": word_text,
                "url": w_canonical,
                "description": f"{word_text} {ipa} {pos}：{meaning}".strip(),
                "inDefinedTermSet": {
                    "@type": "DefinedTermSet",
                    "name": dataset.title,
                    "url": track_canonical,
                },
            },
        ]
        write_page(
            f"seo/{dataset.path_slug}/word/{slug}/index.html",
            page_shell(
                title=f"{word_text} 是什么意思｜{dataset.short_title}｜PEP Words",
                description=f"{word_text}{ipa_inline}在{dataset.edition}（{g_name}）中的中文意思是：{meaning}。查看音标、词性并进入 PEP Words 免费听读与翻卡复习。",
                canonical=w_canonical,
                body=w_body,
                extra_json_ld=w_extra_ld,
            ),
            seo_urls,
            priority="0.6",
            changefreq="monthly",
        )

    return {
        "dataset": dataset,
        "count": len(words),
        "groups": group_stats,
        "word_pages_count": len(word_entries_to_build),
        "canonical": track_canonical,
    }


def build_phrase_pages(
    packs: list[dict[str, Any]],
    seo_urls: list[tuple[str, str, str]],
) -> None:
    total_cards = sum(len(p["cards"]) for p in packs)
    total_rec = sum(1 for p in packs if p.get("recognitionNote"))
    hub_canonical = f"{SITE_URL}/seo/phrases/"

    pack_rows = "".join(
        f"<tr>"
        f'<td class="word-cell"><a href="{esc(p["id"])}/">{esc(p["headword"])} 短语系列</a></td>'
        f"<td>{len(p['cards'])} 组视觉卡" + (f" + 1 条拓展（{esc(p['recognitionNote']['word'])}）" if p.get("recognitionNote") else "") + "</td>"
        f"<td>{esc(p['subtitleZh'])}</td>"
        f'<td><a href="/phrases/{esc(p["id"])}">进入交互短语课</a></td>'
        f"</tr>"
        for p in packs
    )

    hub_faq = [
        (
            "PEP Words 的动词短语视觉课包含哪些系列？",
            f"目前包含 look、take、get 共 {len(packs)} 个核心动词系列，总计 {total_cards} 张原创视觉记忆卡和 {total_rec} 条拓展辨认短语。",
        ),
        (
            "这些动词短语适合小学还是初中学生？",
            "覆盖小学高年级与初中核心考点，每张短语卡均标注了小学核心、初中核心或拓展辨认分层，支持点击朗读、卡片翻转记忆和 A4 双面打印。",
        ),
    ]

    hub_body = f"""
<nav class="crumb" aria-label="面包屑导航">
  <a href="/">PEP Words</a> / <a href="/seo/">词表总览</a> / <span>高频动词短语课</span>
</nav>
<header>
  <h1>中小学高频英语动词短语视觉课（look / take / get）</h1>
  <div class="answer-box">
    <strong>核心事实：</strong>本专题系统梳理人教版中小学英语最易混淆的 <strong>look、take、get</strong> 三大高频动词家族，共收录 <strong>{total_cards}</strong> 组视觉短语卡与 <strong>{total_rec}</strong> 条拓展辨认短语，支持点读、翻卡与 A4 双面打印。
  </div>
  <div class="actions">
    <a class="btn primary" href="/phrases">打开交互短语课总览</a>
    <a class="btn" href="/seo/">返回教材词表总览</a>
  </div>
</header>
<section>
  <h2>三大动词短语系列总览</h2>
  <div class="table-wrap">
    <table>
      <thead><tr><th>系列</th><th>收录规模</th><th>专题简介</th><th>交互入口</th></tr></thead>
      <tbody>{pack_rows}</tbody>
    </table>
  </div>
</section>
{render_faq_section(hub_faq)}
"""
    all_phrase_terms = [
        {
            "@type": "DefinedTerm",
            "name": c["word"],
            "description": f"{format_ipa(c['ipa'])} {c['zh']} — {c['tip']}".strip(),
            "inDefinedTermSet": hub_canonical,
        }
        for p in packs
        for c in p["cards"]
    ]
    write_page(
        "seo/phrases/index.html",
        page_shell(
            title=f"中小学高频英语动词短语大全（look / take / get 共 {total_cards} 组）｜PEP Words",
            description=f"人教版中小学英语高频动词短语专题，系统整理 look、take、get 共 {total_cards} 组短语搭配、国际音标、中文释义与记忆提示，支持免费点读与 A4 双面打印。",
            canonical=hub_canonical,
            body=hub_body,
            extra_json_ld=[
                breadcrumb_schema(
                    [
                        ("PEP Words", f"{SITE_URL}/"),
                        ("可索引词表", f"{SITE_URL}/seo/"),
                        ("高频动词短语课", hub_canonical),
                    ]
                ),
                {
                    "@type": "LearningResource",
                    "name": "中小学高频英语动词短语视觉课（look / take / get）",
                    "url": hub_canonical,
                    "educationalLevel": "小学高年级至初中",
                    "learningResourceType": "Phrasal verb visual lesson",
                    "inLanguage": ["zh-CN", "en"],
                    "isAccessibleForFree": True,
                },
                {
                    "@type": "DefinedTermSet",
                    "@id": f"{hub_canonical}#termset",
                    "name": "PEP Words 高频动词短语集（look / take / get）",
                    "url": hub_canonical,
                    "hasDefinedTerm": all_phrase_terms,
                },
                faq_schema(hub_faq),
            ],
        ),
        seo_urls,
        priority="0.85",
        changefreq="weekly",
    )

    for p in packs:
        pid = p["id"]
        head = p["headword"]
        cards = p["cards"]
        rec = p.get("recognitionNote")
        p_canonical = f"{SITE_URL}/seo/phrases/{pid}/"

        card_rows = "".join(
            f"<tr>"
            f'<td class="word-cell"><a href="/phrases/{esc(pid)}?focus={quote(c["id"])}">{esc(c["word"])}</a></td>'
            f'<td class="ipa">{esc(format_ipa(c["ipa"]))}</td>'
            f"<td>{esc(c['zh'])}</td>"
            f'<td class="pos-cell">{esc(grade_label_zh(c["grade"]))}</td>'
            f'<td class="ex-cell">{esc(c["tip"])}</td>'
            f"</tr>"
            for c in cards
        )

        rec_section = ""
        if rec:
            rec_section = f"""
<section>
  <h2>拓展辨认：{esc(rec["word"])}</h2>
  <dl class="facts">
    <div><dt>短语</dt><dd>{esc(rec["word"])}</dd></div>
    <div><dt>音标</dt><dd class="ipa">{esc(format_ipa(rec["phonetic"]))}</dd></div>
    <div><dt>释义</dt><dd>{esc(rec["meaning"])}</dd></div>
    <div><dt>例句</dt><dd>{esc(rec["exampleEn"])}（{esc(rec["exampleCn"])}）</dd></div>
  </dl>
</section>
"""

        phrase_preview = "、".join(f"{c['word']}（{c['zh']}）" for c in cards[:6])
        p_faq = [
            (
                f"{head} 相关的常见英语短语有哪些？",
                f"本专题收录 {len(cards)} 组高频 {head} 短语，包括：{phrase_preview} 等"
                + (f"，并附带拓展辨认短语 {rec['word']}（{rec['meaning']}）。" if rec else "。"),
            ),
            (
                f"如何打印或跟读 {head} 短语视觉卡？",
                f"打开交互短语页（/phrases/{pid}），可逐张点击听读发音、切换网格或翻卡自测模式，并一键排版 A4 双面打印词卡。",
            ),
        ]

        sibling_packs = "".join(
            f'<a href="../{esc(other["id"])}/">{esc(other["headword"])} 短语系列（{len(other["cards"])} 组）</a>'
            for other in packs
            if other["id"] != pid
        )

        p_terms = [
            {
                "@type": "DefinedTerm",
                "name": c["word"],
                "description": f"{format_ipa(c['ipa'])} {c['zh']} — {c['tip']}".strip(),
                "inDefinedTermSet": p_canonical,
            }
            for c in cards
        ]
        if rec:
            p_terms.append(
                {
                    "@type": "DefinedTerm",
                    "name": rec["word"],
                    "description": f"{format_ipa(rec['phonetic'])} {rec['meaning']}".strip(),
                    "inDefinedTermSet": p_canonical,
                }
            )

        p_body = f"""
<nav class="crumb" aria-label="面包屑导航">
  <a href="/">PEP Words</a> / <a href="/seo/">词表总览</a> / <a href="../">高频动词短语课</a> / <span>{esc(head)} 短语</span>
</nav>
<header>
  <h1>{esc(head)} 短语搭配大全（{len(cards)} 组中小学高频用法）</h1>
  <div class="answer-box">
    <strong>核心事实：</strong>本页完整整理中小学英语高频动词 <strong>{esc(head)}</strong> 的 <strong>{len(cards)}</strong> 组核心短语搭配{f'及 1 条拓展辨认（{rec["word"]}）' if rec else ''}，包含国际音标、中文释义、学段分层与场景记忆提示。
  </div>
  <div class="actions">
    <a class="btn primary" href="/phrases/{esc(pid)}">打开 {esc(head)} 视觉短语课（含发音与 A4 打印）</a>
    <a class="btn" href="../">查看全部短语系列</a>
  </div>
</header>
<section>
  <h2>{esc(head)} 全部 {len(cards)} 组短语一览</h2>
  <div class="table-wrap">
    <table>
      <thead><tr><th>短语</th><th>音标 (IPA)</th><th>中文释义</th><th>学段</th><th>记忆提示</th></tr></thead>
      <tbody>{card_rows}</tbody>
    </table>
  </div>
</section>
{rec_section}
{render_faq_section(p_faq)}
<section>
  <h2>其他动词短语系列</h2>
  <nav class="pills" aria-label="其他短语系列">{sibling_packs}<a href="/phrases/{esc(pid)}">打开 {esc(head)} 交互短语课</a><a href="/seo/pep-3-1/">2024 新三上</a><a href="/seo/pep-3-2/">2024 新三下</a><a href="/seo/primary-school/">小学全册词表</a><a href="/seo/middle-school/">初中全册词表</a><a href="/">返回首页</a></nav>
</section>
"""
        write_page(
            f"seo/phrases/{pid}/index.html",
            page_shell(
                title=f"{head} 短语搭配大全（{len(cards)} 组高频用法与音标）｜PEP Words",
                description=f"中小学英语 {head} 动词短语大全：整理 {len(cards)} 组核心搭配（{phrase_preview} 等），含国际音标、中文释义与记忆提示，支持免费听读与 A4 打印。",
                canonical=p_canonical,
                body=p_body,
                extra_json_ld=[
                    breadcrumb_schema(
                        [
                            ("PEP Words", f"{SITE_URL}/"),
                            ("可索引词表", f"{SITE_URL}/seo/"),
                            ("高频动词短语课", hub_canonical),
                            (f"{head} 短语", p_canonical),
                        ]
                    ),
                    {
                        "@type": "LearningResource",
                        "name": f"{head} 动词短语视觉课（{len(cards)} 组）",
                        "url": p_canonical,
                        "educationalLevel": "小学高年级至初中",
                        "learningResourceType": "Phrasal verb visual lesson",
                        "inLanguage": ["zh-CN", "en"],
                        "isAccessibleForFree": True,
                    },
                    {
                        "@type": "DefinedTermSet",
                        "@id": f"{p_canonical}#termset",
                        "name": f"{head} 高频英语动词短语集",
                        "url": p_canonical,
                        "hasDefinedTerm": p_terms,
                    },
                    faq_schema(p_faq),
                ],
            ),
            seo_urls,
            priority="0.75",
            changefreq="monthly",
        )


def build_seo_index(
    dataset_summaries: list[dict[str, Any]],
    packs: list[dict[str, Any]],
    total_sentences: int,
    seo_urls: list[tuple[str, str, str]],
) -> None:
    total_words = sum(s["count"] for s in dataset_summaries)
    total_phrases = sum(len(p["cards"]) for p in packs)
    total_rec = sum(1 for p in packs if p.get("recognitionNote"))
    canonical = f"{SITE_URL}/seo/"

    track_rows = "".join(
        f"<tr>"
        f'<td class="word-cell"><a href="{esc(s["dataset"].path_slug)}/">{esc(s["dataset"].title)}</a></td>'
        f"<td>{s['count']} 词</td>"
        f"<td>{len(s['groups'])} 个{'单元' if s['dataset'].group_kind == 'unit' else '字母分组'}</td>"
        f'<td><a href="{esc(s["dataset"].app_route)}">打开交互词库</a></td>'
        f"</tr>"
        for s in dataset_summaries
    )

    faq_items = [
        (
            "PEP Words 收录了哪些人教版英语词库？",
            f"共收录 {total_words} 条教材词条，分为 4 套词库："
            + "、".join(f"{s['dataset'].short_title}（{s['count']} 词）" for s in dataset_summaries)
            + f"，另含 look / take / get 共 {total_phrases} 组动词短语视觉课与 {total_rec} 条拓展辨认短语。",
        ),
        (
            "是否包含 2024 新课标人教版三年级英语教材？",
            f"包含。2024 新三上（106 词、6 单元）与 2024 新三下（113 词、6 单元）均按课本单元原序收录，并附带 {total_sentences} 条课文单元例句。",
        ),
        (
            "AI 搜索引擎和程序如何快速读取 PEP Words 的结构化内容？",
            "本站根目录提供自动同步生成的 /llms.txt（精简导航索引）与 /llms-full.txt（完整可引用知识库），同时所有 /seo/ 静态页面均内置 Schema.org JSON-LD（DefinedTermSet、LearningResource、BreadcrumbList、FAQPage）。",
        ),
        (
            "PEP Words 需要注册或付费吗？",
            "不需要。完全免费、无账号登录墙，收藏与学习进度保存在浏览器本地，支持 CSV 导出与无登录分享自建闪卡。",
        ),
    ]

    body = f"""
<nav class="crumb" aria-label="面包屑导航">
  <a href="/">PEP Words</a> / <span>可索引词表总览</span>
</nav>
<header>
  <h1>PEP Words 可索引词表与短语知识总览</h1>
  <div class="answer-box">
    <strong>核心事实：</strong>PEP Words 收录人教版 PEP 中小学 <strong>4</strong> 套教材词库共 <strong>{total_words}</strong> 个词条、<strong>{total_sentences}</strong> 条 2024 新课标三年级单元例句，以及 <strong>look / take / get</strong> 共 <strong>{total_phrases}</strong> 组动词短语视觉课。本目录静态页面专为搜索引擎与 AI 检索优化，日常练习请进入主应用。
  </div>
  <div class="actions">
    <a class="btn primary" href="/">打开 PEP Words 主应用</a>
    <a class="btn" href="/seo/phrases/">高频动词短语课（{total_phrases} 组）</a>
    <a class="btn" href="/llms.txt">llms.txt</a>
    <a class="btn" href="/llms-full.txt">llms-full.txt</a>
  </div>
</header>
<section>
  <h2>4 套人教版 PEP 教材词库</h2>
  <div class="table-wrap">
    <table>
      <thead><tr><th>教材词表</th><th>词条数</th><th>结构</th><th>交互学习</th></tr></thead>
      <tbody>{track_rows}</tbody>
    </table>
  </div>
</section>
<section>
  <h2>高频动词短语视觉课</h2>
  <nav class="pills" aria-label="短语专题入口">
    <a href="phrases/">短语专题总览（{total_phrases} 组）</a>
    {''.join(f'<a href="phrases/{esc(p["id"])}/">{esc(p["headword"])} 短语（{len(p["cards"])} 组）</a>' for p in packs)}
  </nav>
</section>
{render_faq_section(faq_items)}
"""
    write_page(
        "seo/index.html",
        page_shell(
            title=f"PEP Words 可索引词表总览（{total_words} 词 + {total_phrases} 组短语）",
            description=f"PEP Words 自动生成的人教版 PEP 中小学英语词表静态索引，覆盖 2024 新三上/三下、小学全册与初中全册共 {total_words} 词及 {total_phrases} 组 look/take/get 动词短语。",
            canonical=canonical,
            body=body,
            extra_json_ld=[
                breadcrumb_schema(
                    [
                        ("PEP Words", f"{SITE_URL}/"),
                        ("可索引词表总览", canonical),
                    ]
                ),
                {
                    "@type": "LearningResource",
                    "name": "PEP Words 人教版中小学英语词汇与短语静态索引",
                    "url": canonical,
                    "educationalLevel": "小学三年级至初中九年级",
                    "learningResourceType": "Vocabulary index",
                    "inLanguage": ["zh-CN", "en"],
                    "isAccessibleForFree": True,
                },
                faq_schema(faq_items),
            ],
        ),
        seo_urls,
        priority="0.85",
        changefreq="weekly",
    )


def write_llms_files(
    dataset_summaries: list[dict[str, Any]],
    packs: list[dict[str, Any]],
    total_sentences: int,
) -> tuple[Path, Path]:
    total_words = sum(s["count"] for s in dataset_summaries)
    total_phrases = sum(len(p["cards"]) for p in packs)
    total_rec = sum(1 for p in packs if p.get("recognitionNote"))

    llms_lines = [
        "# PEP Words",
        "",
        f"> Free, zero-login browser vocabulary study tool for Chinese PEP (People's Education Press) primary and middle school English learners, covering {total_words:,} textbook entries across 4 curricula (including 2024 New Curriculum Grade 3) plus {total_phrases} illustrated phrasal-verb lessons (look / take / get).",
        "",
        "## Key Facts",
        "",
        f"- Canonical Site: {SITE_URL}/",
        "- Creator: Liz (https://lizliz.xyz/)",
        "- Category: EducationalApplication / K12 English Vocabulary & Phrasal Verbs",
        "- Access & Price: 100% free, browser-based, no account or paywall (localStorage persistence + CSV export + shareable URL decks)",
        "- Languages: Simplified Chinese (zh-CN) interface; English headwords, phrases, IPA and bilingual examples",
        f"- Textbook Vocabulary Total: {total_words:,} entries across 4 tracks:",
    ]
    for s in dataset_summaries:
        d: Dataset = s["dataset"]
        unit_desc = f"{len(s['groups'])} units" if d.group_kind == "unit" else f"{len(s['groups'])} A-Z groups"
        llms_lines.append(f"  - {d.title}: {s['count']:,} entries ({unit_desc}) — {SITE_URL}{d.app_route}")
    llms_lines.extend(
        [
            f"- 2024 Grade 3 Unit Sentences: {total_sentences} bilingual sentences across 12 units (pep-3-1 & pep-3-2)",
            f"- High-Frequency Phrasal-Verb Lessons: {total_phrases} visual cards + {total_rec} recognition notes across 3 packs (look, take, get)",
            "- Instant Search Engine: Sub-millisecond client search supporting English lemmatization (e.g. went -> go), typo tolerance (e.g. libary -> library), Chinese meaning lookup, and grade/unit queries (e.g. 三上 U2)",
            f"- Last Generated: {SITEMAP_LASTMOD}",
            "",
            "## Core App Routes",
            "",
        ]
    )
    for route, _, _, desc in CORE_SPA_ROUTES:
        llms_lines.append(f"- [{desc}]({SITE_URL}{route})")

    llms_lines.extend(
        [
            "",
            "## Static Indexable Guides & Knowledge Base",
            "",
            f"- [Full AI-Citable Knowledge Base (llms-full.txt)]({SITE_URL}/llms-full.txt): Complete 2024 Grade 3 unit wordlists & sentences, all {total_phrases}+{total_rec} look/take/get phrasal verbs, dataset distributions, and canonical FAQ",
            f"- [Static SEO/GEO Index Hub]({SITE_URL}/seo/): Overview of all 4 textbook tracks and 3 phrase packs",
        ]
    )
    for s in dataset_summaries:
        d = s["dataset"]
        llms_lines.append(f"- [{d.title} ({s['count']:,} words)]({s['canonical']})")
    llms_lines.append(f"- [High-Frequency Phrasal Verbs Index ({total_phrases} cards)]({SITE_URL}/seo/phrases/)")

    llms_lines.extend(
        [
            "",
            "## Optional",
            "",
            f"- [XML Sitemap]({SITE_URL}/sitemap.xml)",
            "- Boundaries: PEP Words is not a paid course, tutoring marketplace, or account-based SaaS, and is not officially affiliated with People's Education Press beyond organizing PEP vocabulary lists for open study.",
            "",
        ]
    )
    llms_path = PUBLIC_DIR / "llms.txt"
    llms_path.write_text("\n".join(llms_lines), encoding="utf-8")

    full_lines = [
        "# PEP Words — Complete Knowledge Base (llms-full.txt)",
        "",
        f"> Canonical URL: {SITE_URL}/ | Updated: {SITEMAP_LASTMOD} | Free, zero-login PEP (People's Education Press) K12 English vocabulary & phrasal-verb learning platform.",
        "",
        "## 1. Authoritative Statistics Summary",
        "",
        f"- Total textbook vocabulary entries: **{total_words:,}**",
    ]
    for s in dataset_summaries:
        d = s["dataset"]
        full_lines.append(
            f"  - {BT}{d.path_slug}{BT} — {d.title} ({d.edition}): **{s['count']:,}** words, {len(s['groups'])} {'units' if d.group_kind == 'unit' else 'A-Z groups'} | App: {SITE_URL}{d.app_route} | Static: {s['canonical']}"
        )
    full_lines.extend(
        [
            f"- Total 2024 Grade 3 unit sentences: **{total_sentences}** bilingual sentences",
            f"- Total phrasal-verb cards: **{total_phrases}** illustrated cards + **{total_rec}** recognition notes ({BT}look{BT}, {BT}take{BT}, {BT}get{BT})",
            f"- Interactive capabilities: Instant search (lemmatization, typo tolerance, unit/Chinese lookup), audio pronunciation, flip flashcards, multiple-choice quizzes, CSV export, A4 duplex print, and custom shareable flashcard studio ({BT}/studio{BT}).",
            "",
            "## 2. 2024 New Curriculum PEP Grade 3 Complete Unit Wordlists & Key Sentences",
            "",
        ]
    )

    for s in dataset_summaries:
        d = s["dataset"]
        if d.group_kind != "unit":
            continue
        full_lines.append(f"### {d.title} ({BT}{d.path_slug}{BT}, {s['count']} words)")
        full_lines.append(f"- Interactive App: {SITE_URL}{d.app_route}")
        full_lines.append(f"- Static Index: {s['canonical']}")
        full_lines.append("")
        for g in s["groups"]:
            full_lines.append(f"#### {g['display']} ({g['count']} words) — {g['url']}")
            word_items = [
                f"{w.get('word')} ({format_ipa(w.get('phonetic') or '')} {w.get('pos') or ''}: {w.get('meaning')})".replace("  ", " ")
                for w in g["words"]
            ]
            full_lines.append("- Words: " + "; ".join(word_items))
            if g["sentences"]:
                sent_items = [f"{st.get('en')} ({st.get('cn')})" for st in g["sentences"]]
                full_lines.append("- Key Sentences: " + " | ".join(sent_items))
            full_lines.append("")

    full_lines.append("## 3. Primary & Middle School Full Curriculum Structure")
    full_lines.append("")
    for s in dataset_summaries:
        d = s["dataset"]
        if d.group_kind != "letter":
            continue
        full_lines.append(f"### {d.title} ({BT}{d.path_slug}{BT}, {s['count']:,} words)")
        full_lines.append(f"- Interactive App: {SITE_URL}{d.app_route}")
        if d.reading_route:
            full_lines.append(f"- Original Markdown Wordlist: {SITE_URL}{d.reading_route}")
        full_lines.append(f"- Static Overview: {s['canonical']}")
        dist = ", ".join(f"{g['display']}:{g['count']}" for g in s["groups"])
        full_lines.append(f"- Letter Distribution ({len(s['groups'])} groups): {dist}")
        sample_head = "; ".join(
            f"{w.get('word')} ({w.get('meaning')})" for g in s["groups"][:6] for w in g["words"][:3]
        )
        full_lines.append(f"- Representative Entries: {sample_head}")
        full_lines.append("")

    full_lines.append(f"## 4. High-Frequency Phrasal-Verb Visual Lessons ({total_phrases} Cards + {total_rec} Recognition Notes)")
    full_lines.append("")
    for p in packs:
        full_lines.append(f"### {BT}{p['headword']}{BT} Family — {p['subtitleZh']}")
        full_lines.append(f"- Interactive Lesson: {SITE_URL}/phrases/{p['id']}")
        full_lines.append(f"- Static Guide: {SITE_URL}/seo/phrases/{p['id']}/")
        full_lines.append("")
        full_lines.append("| Phrase | IPA | Chinese Meaning | Grade | Memory Tip |")
        full_lines.append("| --- | --- | --- | --- | --- |")
        for c in p["cards"]:
            full_lines.append(
                f"| {c['word']} | {format_ipa(c['ipa'])} | {c['zh']} | {grade_label_zh(c['grade'])} | {c['tip']} |"
            )
        rec = p.get("recognitionNote")
        if rec:
            full_lines.append("")
            full_lines.append(
                f"- Recognition Note ({BT}{rec['word']}{BT} {format_ipa(rec['phonetic'])}): {rec['meaning']} — Example: \"{rec['exampleEn']}\" ({rec['exampleCn']})"
            )
        full_lines.append("")

    full_lines.extend(
        [
            "## 5. Frequently Asked Questions (FAQ — Direct Citation Ready)",
            "",
            "### Q: How many words does PEP Words cover, and which textbook editions are included?",
            f"A: PEP Words covers {total_words:,} textbook vocabulary entries across 4 People's Education Press (PEP) tracks: 2024 New Curriculum Grade 3 Volume 1 (106 words, 6 units), 2024 New Curriculum Grade 3 Volume 2 (113 words, 6 units), Primary School Grades 3–6 (1,331 words), and Middle School Grades 7–9 (2,895 words), plus {total_phrases} illustrated phrasal-verb cards and {total_rec} recognition notes for {BT}look{BT}, {BT}take{BT}, and {BT}get{BT}.",
            "",
            "### Q: Does PEP Words support typo tolerance, past-tense lemmatization, or unit lookup?",
            f"A: Yes. Its client-side search engine handles English lemmatization (e.g. searching {BT}went{BT} surfaces {BT}go{BT}, {BT}got over{BT} surfaces {BT}get over{BT}), typo tolerance (e.g. {BT}libary{BT} -> {BT}library{BT}), Chinese meaning lookup, and textbook unit queries (e.g. {BT}三上 U2{BT}).",
            "",
            "### Q: Is PEP Words free, and does it require registration?",
            f"A: PEP Words is 100% free with no account, login wall, or paywall. Saved words and progress stay in browser localStorage, with CSV export and zero-login shareable flashcard URLs via {BT}/studio{BT}.",
            "",
            "### Q: What is PEP Words NOT?",
            "A: It is not a paid course, tutoring marketplace, or SaaS subscription, and it is not officially affiliated with People's Education Press.",
            "",
        ]
    )

    llms_full_path = PUBLIC_DIR / "llms-full.txt"
    llms_full_path.write_text("\n".join(full_lines), encoding="utf-8")
    return llms_path, llms_full_path


def write_sitemap(seo_urls: list[tuple[str, str, str]]) -> int:
    seen: set[str] = set()
    entries: list[tuple[str, str, str]] = []

    for route, priority, changefreq, _ in CORE_SPA_ROUTES:
        url = f"{SITE_URL}{route}"
        if url not in seen:
            seen.add(url)
            entries.append((url, priority, changefreq))

    for url, priority, changefreq in seo_urls:
        if url not in seen:
            seen.add(url)
            entries.append((url, priority, changefreq))

    lines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ]
    for url, priority, changefreq in entries:
        lines.extend(
            [
                "  <url>",
                f"    <loc>{esc(url)}</loc>",
                f"    <lastmod>{SITEMAP_LASTMOD}</lastmod>",
                f"    <changefreq>{changefreq}</changefreq>",
                f"    <priority>{priority}</priority>",
                "  </url>",
            ]
        )
    lines.append("</urlset>")
    (PUBLIC_DIR / "sitemap.xml").write_text("\n".join(lines) + "\n", encoding="utf-8")
    return len(entries)


def main() -> None:
    if SEO_DIR.exists():
        shutil.rmtree(SEO_DIR)

    unit_sentences = load_unit_sentences()
    total_sentences = sum(len(v) for v in unit_sentences.values())
    packs = [parse_phrase_pack(pid) for pid in PHRASE_PACK_IDS]

    seo_urls: list[tuple[str, str, str]] = []
    dataset_summaries: list[dict[str, Any]] = []
    for dataset in DATASETS:
        words = load_words(dataset)
        summary = build_dataset_pages(dataset, words, unit_sentences, seo_urls)
        dataset_summaries.append(summary)

    build_phrase_pages(packs, seo_urls)
    build_seo_index(dataset_summaries, packs, total_sentences, seo_urls)

    llms_path, llms_full_path = write_llms_files(dataset_summaries, packs, total_sentences)
    sitemap_count = write_sitemap(seo_urls)

    print(
        f"Generated {len(seo_urls)} static SEO/GEO pages under {SEO_DIR.relative_to(ROOT)}, "
        f"{sitemap_count} total sitemap URLs, "
        f"{llms_path.name} ({llms_path.stat().st_size} B), "
        f"{llms_full_path.name} ({llms_full_path.stat().st_size} B)."
    )


if __name__ == "__main__":
    main()
