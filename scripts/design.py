#!/usr/bin/env python3
"""Small deterministic design selector. All data stays local. Python >=3.10."""
import argparse
import hashlib
import json
import os
import pathlib
import sys

BASE = pathlib.Path(__file__).resolve().parent.parent
DATA = json.loads((BASE / "assets/directions.json").read_text(encoding="utf-8"))
STYLES = DATA["styles"]
PRODUCTS = DATA["products"]
GOALS = DATA["goals"]
WEIGHTS = {"layout": 25, "style": 20, "palette": 15, "type": 15,
           "radius": 10, "motion": 5, "signature": 10}
PLATFORMS = ("web", "ios", "android", "macos", "windows", "cross-platform")
DENSITIES = ("compact", "balanced", "spacious")
CONTENTS = ("data", "text", "photos", "objects", "mixed")
AUDIENCES = ("general", "expert", "older", "youth")
MOODS = ("neutral", "calm", "bold", "precise", "warm", "exclusive", "friendly")
MOTIONS = ("none", "subtle", "snappy", "gentle", "elastic", "cinematic")


def pick(values, seed):
    index = int(hashlib.sha256(seed.encode("utf-8")).hexdigest(), 16)
    return values[index % len(values)]


def fingerprint(spec):
    """Restrict history to the public design vocabulary. Drop user-specific fields."""
    treatments = [*GOALS.values(), *(pr["treatment"] for pr in PRODUCTS.values()
                                        if "treatment" in pr)]
    allowed = {
        "layout": {s for g in treatments for s in g["structures"]},
        "style": set(STYLES),
        "palette": set(DATA["palettes"]) | {"brand"},
        "type": {s["type"] for s in STYLES.values()},
        "radius": {s["radius"] for s in STYLES.values()},
        "motion": set(MOTIONS),
        "signature": {s for g in treatments for s in g["details"]},
    }
    if not isinstance(spec, dict):
        raise ValueError("Expected one design object")
    for key, choices in allowed.items():
        if type(spec.get(key)) not in (str, int) or spec[key] not in choices:
            raise ValueError(f"Missing or unknown history descriptor {key}")
    return {key: spec[key] for key in WEIGHTS}


def read_history(path):
    if path is None:
        return []
    entries = []
    with path.open(encoding="utf-8") as stream:
        for line in stream:
            if line.strip():
                if len(line) > 4096:
                    raise ValueError("Use one short fingerprint per line")
                entries.append(fingerprint(json.loads(line)))
                if len(entries) > 500:
                    entries.pop(0)
    return entries


def similarity(spec, other):
    return sum(weight for key, weight in WEIGHTS.items() if spec[key] == other[key])


def perc(score, maximum):
    return round(maximum * score)


def recommend(args):
    product = PRODUCTS[args.product]
    goal = args.goal or product["goal"]
    task = GOALS[goal]
    if goal == product["goal"]:
        task = {**task, **product.get("treatment", {})}
    content = args.content or product["content"]
    density = args.density or task["density"]
    sensitive = args.high_risk or product.get("critical", False)
    touch = args.platform in ("android", "ios")
    if density == "compact" and (touch or args.audience == "older"):
        density = "balanced"
    brand = args.mood or product["mood"]
    history = read_history(args.history)
    seed = "-".join((args.product, goal, args.platform, args.audience,
                     content, brand, density, args.seed))
    hard_limits = []
    if sensitive:
        hard_limits.append("Confirm high-impact writes; show scope, explicit result and recovery. No speculative completion.")
    if args.audience == "older":
        hard_limits.append("Larger text and controls. Test enlarged labels with the full task.")
    if args.low_power:
        hard_limits.append("Prefer static imagery and simple surface fills. Skip GPU-heavy effects.")
    if args.reduced_motion:
        hard_limits.append("Use static state cues. Retain textual progress and result.")
    if touch:
        hard_limits.append("Single-tap paths, visible gesture alternatives, safe area and keyboard clearance.")
    ranked = []
    for style, s in STYLES.items():
        if args.style and style != args.style:
            continue
        motion = s["motion"]
        if args.reduced_motion:
            motion = "none"
        elif sensitive or args.low_power or args.audience == "older":
            motion = "subtle"
        elif args.frequent and motion in ("cinematic", "elastic", "gentle"):
            motion = "snappy"
        material = "solid" if args.low_power else s["material"]
        # Hierarchy of constraints is tested before preference ranking.
        scores = {
            "task": (15 if style in task["styles"] else 3)
                    + (10 if style in product["styles"] else 2),
            "audience": (14 if args.audience in s["audiences"] else 6)
                        + (6 if density in s["density"] else 1),
            "content": 15 if content in s["content"] else 5,
            "platform": 15 if args.platform in s["platforms"] else 9,
            "brand": 15 if brand in s["moods"] else 5,
            "performance": 5 if not args.low_power or s["material"] == "solid" else 2,
        }
        base_score = sum(scores.values())
        variants = []
        for structure in task["structures"]:
            for detail in task["details"]:
                for palette in (["brand"] if args.accent else s["palettes"]):
                    spec = {
                        "style": style, "layout": structure, "signature": detail,
                        "palette": palette, "type": s["type"], "radius": s["radius"],
                        "motion": motion, "density": density,
                        "accent": args.accent or DATA["palettes"][palette],
                        "material": material, "visual": s["visual"],
                        "depth": "flat" if args.low_power else s["depth"],
                        "icons": s["icons"], "platform": args.platform, "locale": args.locale,
                        "product": args.product, "goal": goal, "mood": brand, "content": content,
                        "audience": args.audience, "layout_note": task["narrow"],
                        "checks": hard_limits, "version": 1,
                    }
                    sim = max((similarity(spec, h) for h in history), default=0)
                    variants.append((sim, spec))
        best_sim = min(sim for sim, _ in variants)
        spec = pick([v for sim, v in variants if sim == best_sim], seed + style)
        scores["variety"] = perc(1 - best_sim / 100, 5)
        ranked.append((base_score + scores["variety"], spec, scores, best_sim))
    ranked.sort(key=lambda v: (-v[0], v[3], v[1]["style"]))
    _, result, scores, overlap = ranked[0]
    out = {
        "design": result,
        "shortlist": [{"direction": v["style"], "fit": n} for n, v, _, _ in ranked[:3]],
        "read_if_needed": ["references/layouts/" + task["layout"] + ".md",
                           "references/platforms/" + args.platform + ".md"],
    }
    if args.locale in ("th", "multi", "rtl"):
        lang = {"th": "thai", "multi": "multilingual", "rtl": "rtl"}[args.locale]
        out["read_if_needed"].append("references/localization/" + lang + ".md")
    if args.explain:
        out["fit_components"] = scores
    if history:
        out["max_similarity"] = overlap
        if overlap > 75:
            out["review"] = "Compare silhouette and hierarchy. Consider two structural changes if the brief allows."
    return out


def color(text):
    import re
    if not re.fullmatch("#[0-9a-fA-F]{6}", text):
        raise argparse.ArgumentTypeError("Use a quoted #RRGGBB hex color")
    return text.upper()


def parse(argv):
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(required=True, dest="command")
    plan = commands.add_parser("plan", help="Select a starting point for new work")
    plan.add_argument("product", choices=sorted(PRODUCTS))
    plan.add_argument("--goal", choices=sorted(GOALS))
    plan.add_argument("--platform", choices=PLATFORMS, default="web")
    plan.add_argument("--locale", choices=["th", "en", "multi", "rtl"], default="en")
    plan.add_argument("--audience", choices=AUDIENCES, default="general")
    plan.add_argument("--content", choices=CONTENTS)
    plan.add_argument("--density", choices=DENSITIES)
    plan.add_argument("--mood", choices=MOODS)
    plan.add_argument("--style", choices=sorted(STYLES))
    plan.add_argument("--accent", type=color)
    plan.add_argument("--seed", default="", help="Stable non-sensitive variation label")
    plan.add_argument("--history", type=pathlib.Path, help="Optional approved fingerprint JSONL")
    plan.add_argument("--save", type=pathlib.Path, help="Create a NEW spec, never overwrite")
    for flag in ("reduced-motion", "high-risk", "low-power", "frequent", "explain"):
        plan.add_argument("--" + flag, action="store_true")
    remember = commands.add_parser("remember", help="Append a seven-field fingerprint with permission")
    remember.add_argument("spec", type=pathlib.Path)
    remember.add_argument("history", type=pathlib.Path)
    return parser.parse_args(argv)


def main(argv=None):
    args = parse(argv)
    try:
        if args.command == "remember":
            record = fingerprint(json.loads(args.spec.read_text(encoding="utf-8")))
            if args.history.suffix != ".jsonl":
                raise ValueError("Choose a dedicated .jsonl file")
            if args.history.is_symlink():
                raise ValueError("History path must not be a symlink")
            if args.history.exists():
                read_history(args.history)
            flags = os.O_WRONLY | os.O_APPEND | os.O_CREAT | getattr(os, "O_NOFOLLOW", 0)
            fd = os.open(args.history, flags, 0o600)
            with os.fdopen(fd, "a", encoding="utf-8") as stream:
                if os.fstat(fd).st_size:
                    with args.history.open("rb") as check:
                        check.seek(-1, 2)
                        if check.read(1) != b"\n":
                            stream.write("\n")
                stream.write(json.dumps(record, separators=(",", ":")) + "\n")
            print("Saved seven design descriptors.")
            return 0
        result = recommend(args)
        if args.save:
            with args.save.open("x", encoding="utf-8") as stream:
                json.dump(result["design"], stream, indent=2, ensure_ascii=False)
                stream.write("\n")
        print(json.dumps(result, ensure_ascii=False, separators=(",", ":")))
    except (ValueError, OSError) as exc:
        print("Cannot prepare design:", exc, file=sys.stderr)
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())
