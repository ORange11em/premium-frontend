"""Offline regression checks for generated CSS, palette pairs, and error handling."""
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

SCRIPT = Path(__file__).resolve().parents[1] / 'scripts' / 'tokens.py'
sys.path.insert(0, str(SCRIPT.parent))
import tokens

BASE = dict(accent="#14634f", density="balanced", radius=14, type="humanist", motion="snappy")


class TokenTests(unittest.TestCase):
    def cli(self, *args):
        return subprocess.run([sys.executable, SCRIPT, *args], capture_output=True, text=True)

    def test_contrast(self):
        self.assertEqual(tokens.contrast("#000000", "#FFFFFF"), 21)
        self.assertEqual(tokens.contrast("#C11334", "#c11334"), 1)
        self.assertAlmostEqual(tokens.contrast("#14634F", "#FFFFFF"), 7.17364, places=4)
        self.assertEqual(self.cli("contrast", "#777777", "#FFFFFF").returncode, 1)
        self.assertEqual(self.cli("contrast", "#777777", "#FFFFFF", "--minimum", "3").returncode, 0)
        self.assertEqual(self.cli("contrast", "#777777", "#FFFFFF", "--minimum", "nan").returncode, 2)
        self.assertEqual(self.cli("contrast", "#fff", "#FFFFFF").returncode, 2)

    def test_ramp_and_semantic_pairs(self):
        for seed in ("#000000", "#FFFFFF", "#888888", "#AA00AA", "#FFFF00", "#FF0000",
                     "#00FF00", "#0000FF", "#00FFFF", "#14634F", "#FBF0EF"):
            with self.subTest(seed=seed):
                data = tokens.generate({**BASE, "accent": seed})
                lightness = [tokens.oklch(data["core"][f"accent-{n}"])[0] for n in tokens.STOPS]
                self.assertTrue(all(i > j for i, j in zip(lightness, lightness[1:])))
                for theme in ("light", "dark"):
                    roles = data[theme]
                    for bg in ("canvas", "surface"):
                        for fg in ("ink", "muted", "success", "warning", "danger", "action"):
                            self.assertGreaterEqual(tokens.contrast(roles[fg], roles[bg]), 4.5)
                        for fg in ("focus", "control-border"):
                            self.assertGreaterEqual(tokens.contrast(roles[fg], roles[bg]), 3)
                    actions = [roles[k] for k in ("action", "action-hover", "action-pressed")]
                    self.assertEqual(len(set(actions)), 3)
                    for fill in actions:
                        self.assertGreaterEqual(tokens.contrast(fill, roles["on-action"]), 4.5)

    def test_style_variants(self):
        for face in tokens.TYPE:
            data = tokens.generate({**BASE, "type": face})
            self.assertIn("Thai", data["core"]["font-display"])
            self.assertIn("Thai", data["core"]["font-body"])
        disabled = tokens.generate({**BASE, "motion": "none", "radius": 0})
        self.assertEqual(disabled["core"]["radius-inner"], "0px")
        self.assertEqual(disabled["core"]["duration-normal"], "0ms")
        self.assertEqual(tokens.generate(BASE)["core"]["radius-inner"], "10px")
        self.assertEqual(tokens.generate(BASE)["reduced"]["duration-fast"], "0ms")

    def test_malformed(self):
        for change in [{"accent": "#ffffff; color: red"}, {"accent": "#ffffffff"},
                       {"motion": "invalid"}, {"density": []}, {"type": None},
                       {"radius": -1}, {"radius": 33}, {"radius": True}, {"radius": 4.9}]:
            with self.assertRaises(ValueError):
                tokens.generate({**BASE, **change})
        for spec in [[], None, {}]:
            with self.assertRaises(ValueError):
                tokens.generate(spec)

    def test_formats(self):
        with tempfile.TemporaryDirectory() as tmp:
            source = Path(tmp) / "design.json"
            source.write_text(json.dumps({**BASE, "comment": "; hacked;"}), encoding="utf-8")
            styles = self.cli(source)
            self.assertEqual(styles.returncode, 0, styles.stderr)
            self.assertNotIn("hacked", styles.stdout)
            self.assertIn("--action:", styles.stdout)
            self.assertIn("prefers-reduced-motion", styles.stdout)
            self.assertIn('[data-theme="dark"]', styles.stdout)
            self.assertEqual(json.loads(self.cli(source, "--format", "json").stdout), tokens.generate(BASE))
            source.write_text("[]", encoding="utf-8")
            invalid = self.cli(source)
            self.assertEqual(invalid.returncode, 2)
            self.assertFalse(invalid.stdout)
            self.assertNotIn("Traceback", invalid.stderr)


if __name__ == '__main__':
    unittest.main()
