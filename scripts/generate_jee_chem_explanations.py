"""Batch-generate short, simple bullet-point explanations for JEE Chemistry PYQs.

Usage (PowerShell):
  $env:GEMINI_API_KEY="your-gemini-api-key"
  python3 scripts/generate_jee_chem_explanations.py
"""

import glob
import json
import os
import time
import urllib.error
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CHEM_GLOB = os.path.join(ROOT, "public", "chapter_questions", "jee-chem-*.json")
MODEL = os.environ.get("GEMINI_MODEL", "gemini-2.5-flash")
BATCH_SIZE = 15


def is_placeholder(q: dict) -> bool:
    steps = q.get("solutionSteps") or []
    joined = " ".join(steps)
    return (
        len(steps) == 0
        or "Verified Answer Key:" in joined
        or "Official JEE Main Paper:" in joined
    )


def call_gemini(api_key: str, batch: list[dict]) -> list[dict]:
    items = []
    for q in batch:
        ans = (
            q.get("numericalAnswer")
            if q.get("format") == "Numerical"
            else (q.get("options") or [])[q.get("correctIndex", 0)]
            if q.get("options")
            else ""
        )
        items.append(
            {
                "id": q["id"],
                "prompt": q.get("prompt", ""),
                "options": q.get("options", []),
                "correctAnswer": ans,
                "chapter": q.get("chapterName", ""),
            }
        )

    prompt = (
        "You are a JEE Main Chemistry teacher. For each question below, write a SIMPLE, CLEAR, SHORT explanation.\n"
        "Rules:\n"
        "- solutionSteps: 2 to 4 very short, easy-to-read bullet points (plain text, no long derivations, no hard jargon).\n"
        "- hinglishMentorNote: 1 to 2 short lines in friendly Hinglish explaining the core concept.\n"
        "- shortcutTrick: 1 crisp formula or memory trick.\n"
        "Return ONLY a JSON array of objects with keys: id, solutionSteps (string[]), hinglishMentorNote (string), shortcutTrick (string).\n\n"
        + json.dumps(items, ensure_ascii=False)
    )

    url = f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent?key={api_key}"
    payload = {
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {
            "responseMimeType": "application/json",
            "temperature": 0.2,
        },
    }
    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=90) as resp:
        body = json.loads(resp.read().decode("utf-8"))
    text = body["candidates"][0]["content"]["parts"][0]["text"]
    return json.loads(text)


def main():
    api_key = os.environ.get("GEMINI_API_KEY") or os.environ.get("GOOGLE_API_KEY")
    if not api_key:
        raise SystemExit(
            "ERROR: GEMINI_API_KEY not set. Run: $env:GEMINI_API_KEY='your_key' and retry."
        )

    files = sorted(glob.glob(CHEM_GLOB))
    print(f"Found {len(files)} JEE Chemistry files.")

    for path in files:
        with open(path, "r", encoding="utf-8") as f:
            questions = json.load(f)

        pending = [q for q in questions if is_placeholder(q)]
        if not pending:
            print(f"[SKIP] {os.path.basename(path)} (all {len(questions)} done)")
            continue

        by_id = {q["id"]: q for q in questions}
        print(f"[WORK] {os.path.basename(path)}: {len(pending)}/{len(questions)} pending")

        for i in range(0, len(pending), BATCH_SIZE):
            batch = pending[i : i + BATCH_SIZE]
            try:
                results = call_gemini(api_key, batch)
                for res in results:
                    target = by_id.get(res.get("id"))
                    if target and res.get("solutionSteps"):
                        target["solutionSteps"] = res["solutionSteps"][:4]
                        target["hinglishMentorNote"] = res.get("hinglishMentorNote", target.get("hinglishMentorNote", ""))
                        target["shortcutTrick"] = res.get("shortcutTrick", target.get("shortcutTrick", ""))
                with open(path, "w", encoding="utf-8") as f:
                    json.dump(questions, f, ensure_ascii=False, indent=2)
                print(f"  saved batch {i + 1}-{min(i + BATCH_SIZE, len(pending))}")
                time.sleep(0.5)
            except (urllib.error.URLError, json.JSONDecodeError, KeyError) as exc:
                print(f"  batch error at {i}: {exc} (retrying in 3s)")
                time.sleep(3)


if __name__ == "__main__":
    main()
