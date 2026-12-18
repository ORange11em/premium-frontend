"""Check the routes, spec contracts, privacy and context bounds offline."""
import contextlib
import io
import json
from pathlib import Path
import re
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
import design
import guide
import tokens


def plan(*args):
    return design.recommend(design.parse(["plan", *args]))


def invoke(*args):
    out = io.StringIO()
    with contextlib.redirect_stdout(out), contextlib.redirect_stderr(out):
        result = design.main(list(map(str, args)))
    return result, out.getvalue()


class DesignTests(unittest.TestCase):
    def test_skill_entry(self):
        content = (ROOT / "SKILL.md").read_text(encoding="utf-8")
        self.assertTrue(content.startswith("---\nname: premium-frontend\n"))
        head = content.split("---\n")[1]
        self.assertIn("description: ", head)
        self.assertLess(len(content.encode()), 6100)
        for command in re.findall(r"python3 scripts/design.py (plan .*)", content):
            self.assertIn("design", plan(*command.split()[1:]))
        self.assertIn("$premium-frontend", (ROOT / "agents/openai.yaml").read_text(encoding="utf-8"))

    def test_matrix(self):
        self.assertEqual(len(design.PRODUCTS), 25)
        self.assertEqual(len(design.STYLES), 12)
        directions = (ROOT / "references/art-direction.md").read_text(encoding="utf-8")
        for style in design.STYLES:
            self.assertIn(f"| {style} |", directions)
            self.assertIn("core", tokens.generate(plan("generic", "--style", style)["design"]))
        for name in design.GOALS:
            self.assertIn(plan("generic", "--goal", name)["design"]["layout"],
                          design.GOALS[name]["structures"])
        for group in (design.PRODUCTS, design.GOALS):
            for data in group.values():
                self.assertTrue(set(data["styles"]).issubset(set(design.STYLES)))
        for product in design.PRODUCTS:
            for platform in design.PLATFORMS:
                args = [product, "--platform", platform, "--explain", "--locale", "th"]
                response = plan(*args)
                spec = response["design"]
                self.assertEqual(len(response["shortlist"]), 3)
                self.assertEqual(response["shortlist"][0]["fit"], sum(response["fit_components"].values()))
                self.assertTrue(all(0 <= v["fit"] <= 100 for v in response["shortlist"]))
                self.assertEqual(design.similarity(design.fingerprint(spec), spec), 100)
                self.assertLess(len(json.dumps(response)), 1900)
                for file in response["read_if_needed"]:
                    self.assertTrue((ROOT / file).is_file(), file)
                if platform in ("ios", "android"):
                    self.assertNotEqual(spec["density"], "compact")

    def test_constraints_take_precedence(self):
        result = plan("clinic", "--platform", "android", "--style", "cinematic",
                      "--density", "compact", "--low-power", "--reduced-motion",
                      "--accent", "#bc8aff", "--audience", "older")["design"]
        self.assertEqual(result["density"], "balanced")
        self.assertEqual(result["motion"], "none")
        self.assertEqual(result["style"], "cinematic")
        self.assertEqual(result["material"], "solid")
        self.assertEqual(result["accent"], "#BC8AFF")
        self.assertEqual(len(result["checks"]), 5)
        self.assertEqual(plan("banking", "--style", "playful")["design"]["motion"], "subtle")
        self.assertNotEqual(plan("developer")["design"]["style"], plan("hotel")["design"]["style"])

    def test_reproducible_new_identity(self):
        a = plan("hotel", "--seed", "first")
        self.assertEqual(a, plan("hotel", "--seed", "first"))
        choices = {plan("hotel", "--seed", str(i))["design"]["layout"] for i in range(12)}
        self.assertGreater(len(choices), 1)
        with tempfile.TemporaryDirectory() as folder:
            spec = Path(folder) / "new.json"
            log = Path(folder) / "history.jsonl"
            args = ["plan", "hotel", "--seed", "private-seed", "--save", spec]
            self.assertEqual(invoke(*args)[0], 0)
            self.assertEqual(invoke(*args)[0], 2)
            self.assertEqual(invoke("remember", spec, log)[0], 0)
            record = json.loads(log.read_text())
            self.assertEqual(set(record), set(design.WEIGHTS))
            new = plan("hotel", "--history", str(log), "--seed", "private-seed")
            self.assertLess(new["max_similarity"], 100)
            self.assertNotEqual(new["design"]["layout"], record["layout"])
            self.assertNotIn("private-seed", log.read_text())
            spec.write_text('{"layout":"confidential"}')
            self.assertEqual(invoke("remember", spec, log)[0], 2)
            self.assertEqual(json.loads(log.read_text()), record)

    def test_bounded_read(self):
        self.assertIn("โอน", guide.excerpt("components/actions"))
        self.assertIn("Art", guide.excerpt("art-direction", "art assets"))
        self.assertLessEqual(len(guide.excerpt("visual", chars=420)), 420)
        for bad in ("../README", "/etc/hosts", "interactions.json", "unknown", "foo/../../bar"):
            with self.assertRaises(ValueError):
                guide.excerpt(bad)
