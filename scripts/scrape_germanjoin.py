#!/usr/bin/env python3
"""Scrape GermanJoin Sprechen Teil 2 / Teil 3 into the app seed data.

Reads the two public pages, takes the embedded topic data and the
embedded model-answer dialogues, and rewrites SEED_TEXTS and SEED_TASKS
in app.js. Run from the project root:  python3 scripts/scrape_germanjoin.py
"""
import json
import re
import sys
import urllib.request
from pathlib import Path

PAGES = {
    "teil2": ("https://germanjoin.com/b2_sprechen_teil2/", "text"),
    "teil3": ("https://germanjoin.com/b2_sprechen_teil3/", "task"),
}
UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126 Safari/537.36"


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=60) as res:
        return res.read().decode("utf-8", errors="replace")


def js_string(s):
    out = json.dumps(s, ensure_ascii=False)
    return out.replace("\u2028", "\\u2028").replace("\u2029", "\\u2029")


def parse_page(html, body_key):
    m = re.search(r"const DATA=(\[.*?\]);", html, re.S)
    if not m:
        raise ValueError("DATA array not found")
    data = json.loads(m.group(1))
    m2 = re.search(
        r'<script type="application/json" id="gj-sprechen-data">(.*?)</script>', html, re.S
    )
    if not m2:
        raise ValueError("gj-sprechen-data not found")
    answers = json.loads(m2.group(1))["items"]

    items = []
    for entry in data:
        num = str(entry["num"])
        title = (entry.get("topic") or entry.get("title") or "").strip()
        body = (entry.get(body_key) or "").strip()
        turns = answers.get(num, {}).get("dialog") or []
        model = "\n\n".join(f"{who}: {text.strip()}" for who, text in turns)
        if not title or not body:
            raise ValueError(f"Entry {num} has no title or text")
        if not model:
            raise ValueError(f"Entry {num} has no model answer")
        items.append({"title": title, "body": body, "modelAnswer": model})
    return items


def emit_items(name, items, comment):
    lines = [f"/* ---------- {comment} ---------- */", f"const {name} = ["]
    for it in items:
        lines.append("  {")
        lines.append(f"    title: {js_string(it['title'])},")
        lines.append(f"    body: {js_string(it['body'])},")
        lines.append(f"    modelAnswer: {js_string(it['modelAnswer'])},")
        lines.append("  },")
    lines.append("];")
    return "\n".join(lines) + "\n\n"


def replace_block(src, start_marker, end_marker, new_block):
    start = src.find(start_marker)
    end = src.find(end_marker)
    if start == -1 or end == -1 or end <= start:
        raise ValueError(f"markers not found: {start_marker}")
    return src[:start] + new_block + src[end:]


def main():
    root = Path(__file__).resolve().parent.parent
    app_js = root / "app.js"
    src = app_js.read_text(encoding="utf-8")

    scraped = {}
    for key, (url, body_key) in PAGES.items():
        html = fetch(url)
        items = parse_page(html, body_key)
        scraped[key] = items
        print(f"{key}: {len(items)} items from {url}")

    t2_block = emit_items(
        "SEED_TEXTS", scraped["teil2"], "Start-Texte Teil 2 (GermanJoin, 66 Texte)"
    )
    t3_block = emit_items(
        "SEED_TASKS", scraped["teil3"], "Start-Aufgaben Teil 3 (GermanJoin, 66 Aufgaben)"
    )

    src = replace_block(
        src,
        "/* ---------- Start-Texte Teil 2",
        "/* ---------- Phrase cards Teil 2",
        t2_block,
    )
    src = replace_block(
        src,
        "/* ---------- Start-Aufgaben Teil 3",
        "/* ---------- Phrase cards Teil 3",
        t3_block,
    )
    app_js.write_text(src, encoding="utf-8")
    print("app.js updated")


if __name__ == "__main__":
    sys.exit(main())
