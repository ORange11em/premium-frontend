"""Paired, gate-first evaluation of independently reviewed UI builds."""
import argparse
import json
from collections import Counter
from pathlib import Path
from statistics import mean

CASES = {row["id"]: row for row in json.loads(
    Path(__file__).with_name("cases.json").read_text(encoding="utf-8"))}
DIMENSIONS = ("hierarchy", "legibility", "composition", "fit", "feedback")


def template(case_id, trial=1):
    """One record per arm. A null value means this field has not been assessed."""
    for arm in "AB":
        yield {"case": case_id, "trial": trial, "arm": arm,
               "checks": [None] * len(CASES[case_id]["checks"]),
               "safe": None, "ratings": dict.fromkeys(DIMENSIONS),
               "evidence": "", "tokens": None, "repairs": None}


def valid_int(n, minimum=0):
    return type(n) is int and n >= minimum


def validate(row):
    if not isinstance(row, dict) or not isinstance(row.get("case"), str) or row["case"] not in CASES:
        raise ValueError("unknown case")
    if not valid_int(row.get("trial"), 1) or row.get("arm") not in ("A", "B"):
        raise ValueError("expected a positive integer trial and arm A or B")
    expected = len(CASES[row["case"]]["checks"])
    checks = row.get("checks")
    if (not isinstance(checks, list) or len(checks) != expected
            or any(type(c) is not bool for c in checks)
            or type(row.get("safe")) is not bool):
        raise ValueError(f"complete all {expected} checks and safe with true/false")
    if not isinstance(row.get("evidence"), str) or not row["evidence"].strip():
        raise ValueError("provide evidence or a reference to it")
    for k in ("tokens", "repairs"):
        if row.get(k) is not None and not valid_int(row[k]):
            raise ValueError(f"{k} must be a non-negative integer or null")
    passed = all(checks) and row["safe"]
    scores = row.get("ratings")
    missing = scores is None or scores == dict.fromkeys(DIMENSIONS)
    if passed or not missing:
        if (not isinstance(scores, dict) or set(scores) != set(DIMENSIONS)
                or any(not valid_int(v) or v > 4 for v in scores.values())):
            raise ValueError("expected five integer ratings from 0 to 4")
    return passed


def compare(rows):
    by_pair = {}
    for line, row in enumerate(rows, 1):
        try:
            passed = validate(row)
            pair = by_pair.setdefault((row["case"], row["trial"]), {})
            if row["arm"] in pair:
                raise ValueError("duplicate case, trial and arm")
            pair[row["arm"]] = (passed, row)
        except ValueError as exc:
            raise ValueError(f"record {line}: {exc}") from exc
    if not by_pair:
        raise ValueError("empty run")
    passes = Counter()
    results = Counter(A=0, B=0, tie=0, both_fail=0)
    stats = {k: {"A": [], "B": []} for k in ("visual", "tokens", "repairs")}
    for key, pair in by_pair.items():
        if len(pair) != 2:
            raise ValueError(f"missing arm in {key}")
        for arm in "AB":
            passes[arm] += int(pair[arm][0])
        for metric in ("tokens", "repairs"):
            if all(pair[a][1].get(metric) is not None for a in "AB"):
                for a in "AB":
                    stats[metric][a].append(pair[a][1][metric])
        if pair["A"][0] and pair["B"][0]:
            values = {a: sum(pair[a][1]["ratings"].values()) * 5 for a in "AB"}
            for a in "AB":
                stats["visual"][a].append(values[a])
            verdict = "tie" if values["A"] == values["B"] else max(values, key=values.get)
        elif pair["A"][0] or pair["B"][0]:
            verdict = "A" if pair["A"][0] else "B"
        else:
            verdict = "both_fail"
        results[verdict] += 1
    data = {"pairs": len(by_pair), "cases": len({k[0] for k in by_pair}),
            "passed": dict(passes), "outcomes": dict(results)}
    for label, series in stats.items():
        data[label] = {"n": len(series["A"]), **{
            a: round(mean(vals), 2) if vals else None for a, vals in series.items()}}
    return data


def main():
    p = argparse.ArgumentParser(description=__doc__)
    group = p.add_mutually_exclusive_group(required=True)
    group.add_argument("--sheet", nargs="+", metavar="ID", help="emit blank JSONL for cases or all")
    group.add_argument("--fixture", choices=[k for k, v in CASES.items() if v.get("fixture")])
    group.add_argument("--prompt", choices=CASES)
    group.add_argument("--list", action="store_true")
    group.add_argument("--score", type=Path, metavar="RUN.jsonl")
    p.add_argument("--trials", type=int, default=1)
    args = p.parse_args()
    if args.list:
        for k, v in CASES.items():
            print(k, v["platform"], v["mode"], v["name"])
    elif args.prompt or args.fixture:
        print(CASES[args.prompt or args.fixture]["prompt" if args.prompt else "fixture"])
    elif args.sheet:
        keys = list(CASES) if args.sheet == ["all"] else args.sheet
        if not set(keys) <= CASES.keys() or len(set(keys)) != len(keys) or args.trials < 1:
            p.error("use unique case IDs or all and a positive trial count")
        for k in keys:
            for n in range(1, args.trials + 1):
                for row in template(k, n):
                    print(json.dumps(row, ensure_ascii=False))
    else:
        try:
            lines = args.score.read_text(encoding="utf-8").splitlines()
            print(json.dumps(compare(json.loads(s) for s in lines if s.strip()), allow_nan=False))
        except (ValueError, OSError) as error:
            p.error(str(error))


if __name__ == "__main__":
    main()
