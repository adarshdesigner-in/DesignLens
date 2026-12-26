"""Check a CSV of text colors against WCAG 2.2 contrast thresholds."""

import argparse
import csv
import json
import re
import sys
from pathlib import Path

LIMITS = {"AA": 4.5, "AA-large": 3, "AAA": 7, "AAA-large": 4.5}


def luminance(color: str) -> float:
    if not re.fullmatch(r"#[0-9a-fA-F]{6}", color):
        raise ValueError(f"expected #RRGGBB, got {color!r}")

    def linear(offset: int) -> float:
        c = int(color[offset:offset + 2], 16) / 255
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4

    return .2126 * linear(1) + .7152 * linear(3) + .0722 * linear(5)


def contrast(text: str, background: str) -> float:
    dark, light = sorted((luminance(text), luminance(background)))
    return (light + .05) / (dark + .05)


def audit(stream):
    rows = csv.reader(stream, strict=True)
    if next(rows, None) != ["name", "text", "background", "target"]:
        raise ValueError("expected header name,text,background,target")
    results = []
    for row in rows:
        if not row:
            continue
        try:
            if len(row) != 4:
                raise ValueError("expected four columns")
            name, text, background, target = (field.strip() for field in row)
            if not name or not name.isprintable():
                raise ValueError("provide a printable component name")
            if target not in LIMITS:
                raise ValueError("target must be one of " + ", ".join(LIMITS))
            ratio = contrast(text, background)
            results.append(dict(name=name, text=text, background=background,
                                target=target, ratio=ratio, passed=ratio >= LIMITS[target]))
        except ValueError as exc:
            raise ValueError(f"line {rows.line_num}: {exc}") from exc
    if not results:
        raise ValueError("add at least one color pair")
    return results


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("file", type=Path)
    parser.add_argument("--json", action="store_true", help="emit machine-readable results")
    args = parser.parse_args()
    try:
        with args.file.open(encoding="utf-8-sig", newline="") as stream:
            results = audit(stream)
    except (OSError, ValueError, csv.Error) as exc:
        parser.error(str(exc))
    if args.json:
        print(json.dumps(results, indent=2))
    else:
        for item in results:
            status = "PASS" if item["passed"] else "FAIL"
            score = int(item["ratio"] * 100) / 100
            print(f"{status}  {item['name']}  {score:.2f}:1  {item['target']}")
    return int(any(not item["passed"] for item in results))


if __name__ == "__main__":
    sys.exit(main())
