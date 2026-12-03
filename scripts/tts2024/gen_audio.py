#!/usr/bin/env python3
"""Batch-generate Doubao TTS audio for PEP 2024 unit wordlists.

Reads work/pilot-books.json (+ optional work/sentences.json) and writes:
  ../../public/audio/word/<slug>.mp3   isolated word pronunciation
  ../../public/audio/ex/<slug>.mp3     per-word example sentence
  ../../public/audio/unit/<book>-u<n>-s<idx>.mp3  unit weaving sentences
Plus work/manifest.json mapping everything for the frontend.

Resumable: existing non-empty files are skipped. Voices rotate round-robin.
Secrets: DOUBAO_API_KEY from ~/.agents/secrets/bytedance-volcengine-doubao.env
"""
from __future__ import annotations

import base64
import json
import os
import re
import sys
import time
import uuid
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib import request as urlrequest

ROOT = Path(__file__).resolve().parent
PUB = ROOT / ".." / ".." / "public"
WORK = ROOT / "work"

VOICES = [
    "en_female_emily_mars_bigtts",
    "en_female_sarah_mars_bigtts",
    "en_male_dryw_mars_bigtts",
]
ENDPOINT = "https://openspeech.bytedance.com/api/v3/tts/unidirectional"
RESOURCE = "seed-tts-1.0"


def load_key() -> str:
    env = Path.home() / ".agents/secrets/bytedance-volcengine-doubao.env"
    key = ""
    for line in env.read_text().splitlines():
        line = line.strip()
        if line.startswith("DOUBAO_API_KEY="):
            key = line.split("=", 1)[1].strip().strip('"').strip("'")
            break
    if not key:
        sys.exit("DOUBAO_API_KEY not found")
    return key


KEY = load_key()


def slugify(text: str) -> str:
    s = re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")
    return re.sub(r"-+", "-", s)


def synth(text: str, voice: str, retries: int = 3) -> bytes | None:
    payload = {
        "user": {"uid": "pep-words-2024"},
        "req_params": {
            "text": text,
            "speaker": voice,
            "audio_params": {"format": "mp3", "sample_rate": 24000},
            "additions": json.dumps({"disable_markdown_filter": True}),
        },
    }
    body = json.dumps(payload).encode("utf-8")
    for attempt in range(retries):
        try:
            req = urlrequest.Request(
                ENDPOINT,
                data=body,
                method="POST",
                headers={
                    "Content-Type": "application/json",
                    "X-Api-Key": KEY,
                    "X-Api-Resource-Id": RESOURCE,
                    "X-Api-Request-Id": str(uuid.uuid4()),
                },
            )
            with urlrequest.urlopen(req, timeout=40) as r:
                raw = r.read().decode("utf-8", "ignore")
            dec = json.JSONDecoder()
            idx = 0
            parts = []
            ok = False
            while idx < len(raw):
                while idx < len(raw) and raw[idx] != "{":
                    idx += 1
                if idx >= len(raw):
                    break
                obj, end = dec.raw_decode(raw, idx)
                idx = end
                code = obj.get("code")
                if code in (20000000, "20000000"):
                    ok = True
                elif code not in (0, "0", None):
                    print(f"  api code={code}: {str(obj)[:160]}", flush=True)
                    break
                if obj.get("data"):
                    parts.append(base64.b64decode(obj["data"]))
            blob = b"".join(parts)
            if blob and (ok or len(blob) > 800):
                return blob
        except Exception as e:
            print(f"  attempt {attempt + 1} error: {e}", flush=True)
        time.sleep(1.5 * (attempt + 1))
    return None


def job_one(task: dict) -> dict:
    out = Path(task["out"])
    if out.exists() and out.stat().st_size > 800:
        return {**task, "status": "skip"}
    out.parent.mkdir(parents=True, exist_ok=True)
    blob = synth(task["text"], task["voice"])
    if not blob:
        return {**task, "status": "fail"}
    out.write_bytes(blob)
    return {**task, "status": "ok", "bytes": len(blob)}


def build_tasks() -> list[dict]:
    books = json.load(open(WORK / "pilot-books.json"))
    tasks = []
    i = 0
    seen_words: set[str] = set()
    seen_ex: set[str] = set()
    for book_id, book in books.items():
        for unit in book["units"]:
            for w in unit["words"]:
                slug = slugify(w["w"])
                if slug not in seen_words:
                    seen_words.add(slug)
                    tasks.append({
                        "kind": "word", "key": slug, "text": w["w"],
                        "voice": VOICES[i % len(VOICES)],
                        "out": str(PUB / "audio" / "word" / f"{slug}.mp3"),
                    })
                    i += 1
                ex = (w.get("ex") or "").strip()
                if ex and slug not in seen_ex:
                    seen_ex.add(slug)
                    tasks.append({
                        "kind": "ex", "key": slug, "text": ex,
                        "voice": VOICES[i % len(VOICES)],
                        "out": str(PUB / "audio" / "ex" / f"{slug}.mp3"),
                    })
                    i += 1
    # unit weaving sentences (generated separately into work/sentences.json)
    sfile = WORK / "sentences.json"
    if sfile.exists():
        sents = json.load(open(sfile))
        for row in sents:
            tasks.append({
                "kind": "unit", "key": row["id"], "text": row["en"],
                "voice": VOICES[i % len(VOICES)],
                "out": str(PUB / "audio" / "unit" / f"{row['id']}.mp3"),
            })
            i += 1
    return tasks


def main() -> None:
    tasks = build_tasks()
    only = sys.argv[1] if len(sys.argv) > 1 else None
    if only:
        tasks = [t for t in tasks if t["kind"] == only]
    print(f"tasks: {len(tasks)}", flush=True)
    results = []
    with ThreadPoolExecutor(max_workers=5) as pool:
        for n, r in enumerate(pool.map(job_one, tasks), 1):
            results.append(r)
            if n % 25 == 0 or r["status"] == "fail":
                done = sum(1 for x in results if x["status"] in ("ok", "skip"))
                print(f"[{n}/{len(tasks)}] done={done} fail={sum(1 for x in results if x['status']=='fail')} last={r['key']}:{r['status']}", flush=True)
    fails = [r for r in results if r["status"] == "fail"]
    ok = sum(1 for r in results if r["status"] == "ok")
    skip = sum(1 for r in results if r["status"] == "skip")
    print(f"DONE ok={ok} skip={skip} fail={len(fails)}", flush=True)
    if fails:
        for f in fails[:15]:
            print("FAIL:", f["key"], f["text"][:60], flush=True)
    # manifest
    manifest = {}
    for r in results:
        if r["status"] in ("ok", "skip"):
            rel = os.path.relpath(r["out"], PUB)
            manifest.setdefault(r["kind"], {})[r["key"]] = rel.replace(os.sep, "/")
    mfile = WORK / "manifest.json"
    old = {}
    if mfile.exists():
        old = json.load(open(mfile))
    for kind, entries in manifest.items():
        old.setdefault(kind, {}).update(entries)
    json.dump(old, open(mfile, "w"), ensure_ascii=False, indent=1, sort_keys=True)
    print(f"manifest: {sum(len(v) for v in old.values())} entries", flush=True)


if __name__ == "__main__":
    main()
