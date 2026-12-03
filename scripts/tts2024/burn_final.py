#!/usr/bin/env python3
"""Final burn: unit sentences + extra words (pep-4-1/cz-7-2) reusing gen_audio."""
import json, os
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from gen_audio import job_one, VOICES, PUB, WORK

tasks = []
i = 0
have = {f[:-4] for f in os.listdir(PUB / "audio" / "word") if f.endswith(".mp3")} if (PUB / "audio" / "word").exists() else set()

# unit sentences
for row in json.load(open(WORK / "sentences.json")):
    tasks.append({"kind": "unit", "key": row["id"], "text": row["en"],
                  "voice": VOICES[i % len(VOICES)],
                  "out": str(PUB / "audio" / "unit" / f"{row['id']}.mp3")})
    i += 1

# extra words
for book in json.load(open(WORK / "extra-words.json")):
    for w in book["words"]:
        slug = w["slug"]
        tasks.append({"kind": "word", "key": slug, "text": w["w"],
                      "voice": VOICES[i % len(VOICES)],
                      "out": str(PUB / "audio" / "word" / f"{slug}.mp3")})
        i += 1

print(f"burn tasks: {len(tasks)}", flush=True)
results = []
with ThreadPoolExecutor(max_workers=5) as pool:
    for n, r in enumerate(pool.map(job_one, tasks), 1):
        results.append(r)
        if n % 50 == 0 or r["status"] == "fail":
            ok = sum(1 for x in results if x["status"] == "ok")
            skip = sum(1 for x in results if x["status"] == "skip")
            fail = sum(1 for x in results if x["status"] == "fail")
            print(f"[{n}/{len(tasks)}] ok={ok} skip={skip} fail={fail} last={r['key']}", flush=True)
ok = sum(1 for x in results if x["status"] == "ok")
skip = sum(1 for x in results if x["status"] == "skip")
fails = [x for x in results if x["status"] == "fail"]
print(f"BURN DONE ok={ok} skip={skip} fail={len(fails)}", flush=True)
for f in fails[:10]:
    print("FAIL:", f["key"], flush=True)

# merge into manifest
mfile = WORK / "manifest.json"
man = json.load(open(mfile)) if mfile.exists() else {}
for r in results:
    if r["status"] in ("ok", "skip"):
        rel = os.path.relpath(r["out"], PUB).replace(os.sep, "/")
        man.setdefault(r["kind"], {})[r["key"]] = rel
json.dump(man, open(mfile, "w"), ensure_ascii=False, indent=1, sort_keys=True)
print("manifest entries:", sum(len(v) for v in man.values()), flush=True)
