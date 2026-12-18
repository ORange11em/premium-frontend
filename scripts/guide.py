#!/usr/bin/env python3
"""Print a single bounded reference or section for small-context agents."""
import argparse
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1] / "references"


def excerpt(name, section="", chars=2600):
    if not re.fullmatch(r"[a-z0-9-]+(?:/[a-z0-9-]+)?", name):
        raise ValueError("Use a guide key such as components/forms")
    path = (ROOT / (name + ".md")).resolve()
    if not path.is_relative_to(ROOT) or not path.is_file():
        raise ValueError("Unknown guide. Try router")
    body = path.read_text(encoding="utf-8")
    if section:
        blocks = re.split(r"(?m)(?=^## )", body)
        blocks = [v for v in blocks if v and section.casefold() in v.splitlines()[0].casefold()]
        if not blocks:
            raise ValueError("No matching heading")
        body = blocks[0]
    if len(body) <= chars:
        return body.strip()
    short = body[:chars - 56].rsplit("\n", 1)[0]
    if short.count("```") % 2:
        short = short.rsplit("```", 1)[0]
    return short.rstrip() + "\n[Excerpt ends. Select --section or increase --chars.]"


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("name", help="Path under references, without .md")
    parser.add_argument("--section", default="", help="First matching H2 heading")
    parser.add_argument("--chars", type=int, default=2600)
    args = parser.parse_args()
    if not 300 <= args.chars <= 8000:
        parser.error("Choose a character budget of 300 to 8000")
    try:
        print(excerpt(args.name, args.section, args.chars))
    except (OSError, ValueError) as exc:
        parser.error(str(exc))
