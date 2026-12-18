import json
import re
import subprocess
import sys
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
CLI = ROOT / "scripts" / "motion.py"
FIRST_IDS = """
toggle press magnet confetti morph counter hover ripple scale focus haptic state
page shared layout stagger fade slide reveal parallax scroll flip choreo view
skeleton shimmer optimistic toast snack validation success error empty progress undo
drag reorder swipe refresh rubber inertia snap spring tracking spotlight tilt
gradient liquid
""".split()


class MotionCatalogTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = json.loads((ROOT / "references/interactions.json").read_text("utf-8"))

    def find(self, *args):
        output = subprocess.check_output([sys.executable, str(CLI), *args], cwd=ROOT / "tests")
        return json.loads(output)

    def test_records(self):
        keys = [r["id"] for r in self.rows]
        self.assertEqual(keys[:48], FIRST_IDS)
        self.assertGreaterEqual(len(keys), 102)
        self.assertEqual(len(keys), len(set(keys)))
        for row in self.rows:
            self.assertEqual(set(row), set("id name thai use avoid defaults fallback".split()))
            self.assertTrue(all(isinstance(v, str) and v.strip() for v in row.values()))
            self.assertRegex(row["thai"], "[ก-๛]")
            self.assertTrue(re.fullmatch("[a-z0-9]+(-[a-z0-9]+)*", row["id"]))

    def test_lookup(self):
        for query, expected in [
            ("PRESS", "press"),
            ("สปริง", "spring"),
            ("NUMBER ticker", "ticker"),
            ("selection-haptic", "selection-haptic"),
            ("View Transitions API", "view"),
            ("Swipe", "swipe"),
            ("Magnetic Button", "magnet"),
            ("confirm_sound", "confirm-sound"),
            ("floating label", "float-label"),
        ]:
            with self.subTest(query=query):
                self.assertEqual(self.find(query, "--limit", "1")[0]["id"], expected)

    def test_bounds(self):
        self.assertEqual(self.find("xyz-9876"), [])
        self.assertEqual(len(self.find("Animation")), 3)
        self.assertEqual(len(self.find("animation", "--limit", "8")), 8)
        for args in [(" ",), ("hover", "--limit", "9"), ("hover", "--limit", "0")]:
            result = subprocess.run([sys.executable, str(CLI), *args], capture_output=True)
            self.assertEqual(result.returncode, 2)


if __name__ == "__main__":
    unittest.main()
