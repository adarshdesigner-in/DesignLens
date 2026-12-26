import io
import json
import subprocess
import sys
import unittest
from pathlib import Path

from designlens import audit, contrast

ROOT = Path(__file__).parent
HEADER = "name,text,background,target\n"


class ContrastTests(unittest.TestCase):
    def test_extremes(self):
        self.assertEqual(contrast("#FFFFFF", "#000000"), 21)
        self.assertEqual(contrast("#ffffff", "#ffffff"), 1)

    def test_threshold(self):
        for shade, expected in [("#777777", False), ("#767676", True)]:
            result = audit(io.StringIO(HEADER + f"Label,{shade},#ffffff,AA"))
            self.assertEqual(result[0]["passed"], expected)

    def test_targets(self):
        for target, expected in zip(["AA", "AA-large", "AAA", "AAA-large"],
                                    [False, True, False, False]):
            row = f'"Hero, light",#7061df,#f6f5ff,{target}'
            self.assertEqual(audit(io.StringIO(HEADER + row))[0]["passed"], expected)

    def test_invalid_input(self):
        for row in ["", "a,b", "x,#abc,#ffffff,AA", "x,#ffffff,#000000,A"]:
            with self.assertRaises(ValueError):
                audit(io.StringIO(HEADER + row))

    def test_cli(self):
        for file, code in [("palette.csv", 0), ("failing-example.csv", 1), ("README.md", 2)]:
            proc = subprocess.run([sys.executable, "designlens.py", file, "--json"],
                                  cwd=ROOT, capture_output=True, text=True)
            self.assertEqual(proc.returncode, code, proc.stderr)
            if code != 2:
                self.assertEqual(json.loads(proc.stdout)[0]["passed"], code == 0)
