"""Search a small subset of the local motion catalog. Python 3.10+, no dependencies."""

import argparse
import json
import sys
import unicodedata
from pathlib import Path


CATALOG = Path(__file__).resolve().parents[1] / "references" / "interactions.json"


def normalize(value):
    """Fold English punctuation while preserving Thai combining marks."""
    text = unicodedata.normalize("NFC", value).casefold()
    text = "".join(
        " " if unicodedata.category(c)[0] in "PSZ" else c
        for c in text
    )
    return " ".join(text.split())


def search(query, limit=3):
    query = normalize(query)
    if not query:
        return []
    tokens = query.split()
    rows = json.loads(CATALOG.read_text(encoding="utf-8"))
    hits = []
    for row in rows:
        key = normalize(row["id"])
        name = normalize(row["name"])
        thai = normalize(row["thai"])
        title = f"{key} {name} {thai}"
        context = title + " " + normalize(row["use"])
        if query == key:
            rank = 0
        elif query in (name, thai):
            rank = 1
        elif name.startswith(query) or query in thai:
            rank = 2
        elif query in title:
            rank = 3
        elif all(term in title for term in tokens):
            rank = 4
        elif all(term in context for term in tokens):
            rank = 5
        else:
            continue
        hits.append((rank, row))
    # Stable sort gives the curated starter examples priority on ties.
    hits.sort(key=lambda pair: pair[0])
    return [row for _, row in hits[:limit]]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("query", help="English name, Thai phrase, use case or exact ID")
    parser.add_argument("--limit", type=int, choices=range(1, 9), default=3)
    args = parser.parse_args()
    if not normalize(args.query):
        parser.error("enter a word or phrase")
    try:
        result = search(args.query, args.limit)
    except (OSError, ValueError, KeyError) as exc:
        parser.error(f"cannot read motion catalog: {exc}")
    sys.stdout.reconfigure(encoding="utf-8")
    print(json.dumps(result, ensure_ascii=False, separators=(",", ":")))


if __name__ == "__main__":
    main()
