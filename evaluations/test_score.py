"""Synthetic fixtures for the scorer. These are not benchmark results."""
import json
from pathlib import Path
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parent))
from score import CASES, DIMENSIONS, compare, template


def pair(trial=1):
    rows = list(template("T12", trial))
    for index, row in enumerate(rows):
        row.update(checks=[True] * 3, safe=True, evidence="synthetic",
                   ratings=dict.fromkeys(DIMENSIONS, index + 1))
    return rows


class ScoreTests(unittest.TestCase):
    def test_cases(self):
        raw = json.loads(Path(__file__).with_name("cases.json").read_text(encoding="utf-8"))
        self.assertEqual(len(raw), len(CASES))
        self.assertEqual(len(raw), 16)
        for r in raw:
            self.assertEqual(len(r["checks"]), 3)
            self.assertTrue(r["prompt"])
        self.assertIn("window.requests", CASES["T13"]["fixture"])
        self.assertIn("ล้างตัวกรอง", CASES["T14"]["fixture"])

    def test_gates_and_paired_means(self):
        a, b = pair()
        b["checks"][1] = False
        b["tokens"] = 20
        c, d = pair(2)
        c["tokens"], d["tokens"] = 10, 8
        score = compare([b, a, c, d])
        self.assertEqual(score["outcomes"], {"A": 1, "B": 1, "tie": 0, "both_fail": 0})
        self.assertEqual(score["passed"], {"A": 2, "B": 1})
        self.assertEqual(score["visual"], {"n": 1, "A": 25, "B": 50})
        self.assertEqual(score["tokens"], {"n": 1, "A": 10, "B": 8})
        self.assertIsNone(score["repairs"]["A"])

    def test_failures_and_ties(self):
        a, b = pair()
        a["safe"] = b["safe"] = False
        a["ratings"] = b["ratings"] = None
        result = compare([a, b])
        self.assertEqual(result["outcomes"]["both_fail"], 1)
        self.assertIsNone(result["visual"]["A"])
        c, d = pair(2)
        c["ratings"] = d["ratings"]
        self.assertEqual(compare([d, c])["outcomes"]["tie"], 1)

    def test_reject_incomplete_and_malformed_records(self):
        a, b = pair()
        for rows in ([], [a], [a, b, a], list(template("T05")),
                     [a, dict(b, case="unknown")], [a, dict(b, safe=1)],
                     [a, dict(b, tokens=-1)], [a, dict(b, evidence=" ")],
                     [a, dict(b, checks=[True] * 2)],
                     [a, dict(b, ratings=dict.fromkeys(DIMENSIONS, 5))]):
            with self.subTest(rows=rows), self.assertRaises(ValueError):
                compare(rows)


if __name__ == "__main__":
    unittest.main()
