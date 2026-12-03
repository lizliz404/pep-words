#!/usr/bin/env python3
"""Generate unit-weaving sentences with a strong LLM (Ark doubao-seed-2-1-pro).

For each unit: cover every target word at least once across 6-10 short,
grade-appropriate sentences that weave 2-4 target words each. Output
work/sentences.json rows: {id, book, unit, en, cn, words}.
"""
import json, os, sys, time
from pathlib import Path
from urllib import request as urlrequest

ROOT = Path(__file__).resolve().parent
WORK = ROOT / "work"

def ark_env():
    env = {}
    for line in open(os.path.expanduser("~/.agents/secrets/bytedance-volcengine-ark.env")):
        line = line.strip()
        if "=" in line and not line.startswith("#"):
            k, v = line.split("=", 1)
            env[k.strip()] = v.strip().strip('"').strip("'")
    return env

ENV = ark_env()
MODEL = "deepseek-v4-1-flash-261017"

def chat(prompt: str, retries=3) -> str:
    body = json.dumps({
        "model": MODEL,
        "messages": [{"role": "user", "content": prompt}],
        "temperature": 0.7,
    }).encode()
    for a in range(retries):
        try:
            req = urlrequest.Request(
                ENV["OPENAI_BASE_URL"].rstrip("/") + "/chat/completions",
                data=body, method="POST",
                headers={"Content-Type": "application/json", "Authorization": "Bearer " + ENV["OPENAI_API_KEY"]})
            with urlrequest.urlopen(req, timeout=120) as r:
                d = json.loads(r.read().decode())
            return d["choices"][0]["message"]["content"]
        except Exception as e:
            print(f"  ark err: {e}", flush=True)
            time.sleep(2 * (a + 1))
    return ""

PROMPT = """你是小学英语教材编写专家，为初学者写句子——就像人教版教材课文那样自然、简单、上口。

这是人教版 PEP {grade} {unit}（{unit_cn}）的单词表：

{wordlist}

请编写 {n} 个英文句子，要求：
1. 把这些单词全部用完——每个词至少在一个句子里出现一次（用原型或合理变形）
2. 每个句子自然串联 2-4 个目标词，句子长度 5-12 个词
3. 语法严格限制在小学{grade_cn}初学者水平：一般现在时、简单疑问句、祈使句，不许用过去时、完成时、从句套从句
4. 场景贴近小学生日常（课堂、交友、游戏、家庭）
5. 每句附准确中文翻译

好句子的样子（风格示范，注意多词自然共现）：
- I smile and say hi to my new friend.（smile/say/friend 三词自然共现，动作连贯）
- Nice to meet you! Let's share and play together.（像孩子真会说的话）
- Listen carefully, then open your mouth and repeat.（课堂场景，指令清晰）

坏句子的样子（禁止）：
- Please help me put my arm here.（语义古怪，没人这样说话）
- I look at my eye and smile with my mouth.（逻辑不通、冗余）
- 逐词堆砌、动作之间没有逻辑联系的句子

关键检验：每个句子都必须是英语母语者真的会说的话，且适合课堂跟读。

严格输出 JSON，不要任何其他文字：
{{"sentences":[{{"en":"...","cn":"...","words":["用到的目标词原型1","2"]}}]}}"""

def extract_json(text: str):
    text = text.strip()
    if text.startswith("```"):
        text = text.split("```")[1]
        if text.startswith("json"):
            text = text[4:]
    start = text.find("{")
    end = text.rfind("}")
    if start == -1 or end == -1:
        return None
    try:
        return json.loads(text[start:end + 1])
    except Exception:
        return None

def gen_unit(book_id: str, book: dict, unit: dict) -> list[dict]:
    words = [w["w"] for w in unit["words"]]
    wl = "\n".join(f"- {w['w']} ({w['pos']}) {w['cn']}" for w in unit["words"])
    n = max(6, min(10, (len(words) + 2) // 3))
    grade = book.get("grade", 3)
    prompt = PROMPT.format(
        grade=f"{grade}年级", grade_cn="三年级",
        unit=unit["name"].split("·")[1].strip() if "·" in unit["name"] else unit["name"],
        unit_cn=unit["name"].split("·")[-1].strip() if "·" in unit["name"] else "",
        wordlist=wl, n=n)
    rows = []
    missing = words
    for attempt in range(3):
        out = chat(prompt)
        d = extract_json(out)
        if not d or "sentences" not in d:
            print("  bad json, retry", flush=True)
            continue
        rows = []
        covered = set()
        for s in d["sentences"]:
            en = (s.get("en") or "").strip()
            cn = (s.get("cn") or "").strip()
            if not en or not cn:
                continue
            used = [w for w in words if w.lower() in en.lower() or any(w.lower() in en.lower() for w in [w])]
            # coverage by simple substring on lowercase
            used = [w for w in words if w.lower() in en.lower()]
            covered.update(u.lower() for u in used)
            rows.append({"en": en, "cn": cn, "words": used})
        missing = [w for w in words if w.lower() not in covered]
        if not missing:
            return rows, []
        print(f"  missing after attempt {attempt+1}: {missing}", flush=True)
        if attempt == 2:
            return rows, missing
        prompt += f"\n\n上次漏掉了这些词：{', '.join(missing)}。请确保每个词都用到。"
    return rows, missing

def main():
    books = json.load(open(WORK / "pilot-books.json"))
    only = sys.argv[1] if len(sys.argv) > 1 else None
    all_rows = []
    if (WORK / "sentences.json").exists():
        all_rows = json.load(open(WORK / "sentences.json"))
    done_ids = {r["unit"] for r in all_rows}
    for book_id, book in books.items():
        for unit in book["units"]:
            uid = f"{book_id}-{unit['id']}"
            if only and uid != only:
                continue
            if uid in done_ids and not only:
                print(f"skip {uid} (done)", flush=True)
                continue
            print(f"gen {uid}: {unit['name']}", flush=True)
            rows, missing = gen_unit(book_id, book, unit)
            for i, r in enumerate(rows, 1):
                all_rows.append({"id": f"{uid}-s{i}", "book": book_id, "unit": uid, **r})
            print(f"  -> {len(rows)} sentences, missing={missing}", flush=True)
            if only:
                for r in rows:
                    print("   ", r["en"], "|", r["cn"], flush=True)
    if not only:
        json.dump(all_rows, open(WORK / "sentences.json", "w"), ensure_ascii=False, indent=1)
        print(f"total sentences: {len(all_rows)}", flush=True)

if __name__ == "__main__":
    main()
