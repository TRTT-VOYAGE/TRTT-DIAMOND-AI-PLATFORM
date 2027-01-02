#!/usr/bin/env python3
"""Validate and assemble the dependency-free Learning School demo site."""
from __future__ import annotations

from html.parser import HTMLParser
from pathlib import Path
import shutil
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "index.html"
GOVERNANCE_SOURCE = ROOT / "workspace-governance.html"
ASSETS = ROOT / "assets"
OUTPUT = ROOT / "dist"


class SiteValidator(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.lang = ""
        self.title = 0
        self.h1 = 0
        self.main = 0
        self.viewport = False
        self.ids: set[str] = set()
        self.references: list[str] = []
        self.errors: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        values = dict(attrs)
        if tag == "html":
            self.lang = values.get("lang") or ""
        elif tag == "title":
            self.title += 1
        elif tag == "h1":
            self.h1 += 1
        elif tag == "main":
            self.main += 1
        elif tag == "meta" and values.get("name", "").lower() == "viewport":
            self.viewport = bool(values.get("content"))
        for attr in ("src", "href"):
            value = values.get(attr) or ""
            if value.startswith("assets/"):
                self.references.append(value)
        element_id = values.get("id")
        if element_id:
            if element_id in self.ids:
                self.errors.append(f"Duplicate id: {element_id}")
            self.ids.add(element_id)


def validate_page(path: Path, label: str) -> bool:
    if not path.is_file():
        print(f"FAIL: {label} is missing", file=sys.stderr)
        return False
    parser = SiteValidator()
    try:
        parser.feed(path.read_text(encoding="utf-8"))
        parser.close()
    except Exception as exc:
        print(f"FAIL: {label} HTML parsing error: {exc}", file=sys.stderr)
        return False
    checks = {
        f"{label} document language": bool(parser.lang),
        f"{label} page title": parser.title > 0,
        f"{label} main heading": parser.h1 > 0,
        f"{label} main landmark": parser.main > 0,
        f"{label} responsive viewport": parser.viewport,
        f"{label} no duplicate IDs": not parser.errors,
        f"{label} referenced assets exist": all((ROOT / ref).is_file() for ref in parser.references),
    }
    for name, passed in checks.items():
        print(f'{"PASS" if passed else "FAIL"}: {name}')
    for error in parser.errors:
        print(f"ERROR: {error}", file=sys.stderr)
    return all(checks.values())


def run_node_checks() -> bool:
    commands = [
        ["node", "--check", str(ASSETS / "app.js")],
        ["node", "--check", str(ASSETS / "iqra-reader.js")],
        ["node", "--check", str(ASSETS / "iqra-gate.js")],
        [sys.executable, "-m", "unittest", "discover", "-s", "tests", "-p", "test_iqra_gate.py", "-v"],
        ["node", "--check", str(ROOT / "service-worker.js")],
        ["node", "--check", str(ASSETS / "workspace-governance.js")],
        ["node", "--check", str(ASSETS / "workspace-governance-ui.js")],
        ["node", "--test", str(ROOT / "tests" / "workspace-governance.test.js")],
    ]
    for command in commands:
        try:
            result = subprocess.run(command, cwd=ROOT, check=False, text=True, capture_output=True)
        except FileNotFoundError:
            print("NOT TESTED: Node.js is unavailable; install Node.js 22 to run JavaScript checks")
            return False
        print(f"COMMAND: {' '.join(command)}")
        if result.stdout:
            print(result.stdout.rstrip())
        if result.stderr:
            print(result.stderr.rstrip(), file=sys.stderr)
        if result.returncode != 0:
            print(f"FAIL: command exited {result.returncode}", file=sys.stderr)
            return False
    print("PASS: JavaScript syntax and workspace governance tests")
    return True


def main() -> int:
    if not ASSETS.is_dir():
        print("FAIL: assets directory is missing", file=sys.stderr)
        return 1
    pages_ok = validate_page(SOURCE, "main site") and validate_page(GOVERNANCE_SOURCE, "workspace governance")
    checks = {
        "application stylesheet exists": (ASSETS / "app.css").is_file(),
        "application script exists": (ASSETS / "app.js").is_file(),
        "IQRA offline reader script exists": (ASSETS / "iqra-reader.js").is_file(),
        "IQRA Gate script exists": (ASSETS / "iqra-gate.js").is_file(),
        "IQRA Gate content exists": (ASSETS / "iqra-gate-content.html").is_file(),
        "IQRA Gate stylesheet exists": (ASSETS / "iqra-gate.css").is_file(),
        "PWA service worker exists": (ROOT / "service-worker.js").is_file(),
        "PWA manifest exists": (ROOT / "manifest.webmanifest").is_file(),
        "IQRA offline reader stylesheet is bundled in app.css": "IQRA offline reader" in (ASSETS / "app.css").read_text(encoding="utf-8"),
        "workspace governance stylesheet exists": (ASSETS / "workspace-governance.css").is_file(),
        "workspace governance script exists": (ASSETS / "workspace-governance.js").is_file(),
        "workspace governance UI script exists": (ASSETS / "workspace-governance-ui.js").is_file(),
    }
    for name, passed in checks.items():
        print(f'{"PASS" if passed else "FAIL"}: {name}')
    if not pages_ok or not all(checks.values()) or not run_node_checks():
        return 1
    if OUTPUT.exists():
        shutil.rmtree(OUTPUT)
    OUTPUT.mkdir(parents=True)
    shutil.copy2(SOURCE, OUTPUT / "index.html")
    shutil.copy2(GOVERNANCE_SOURCE, OUTPUT / "workspace-governance.html")
    shutil.copytree(ASSETS, OUTPUT / "assets")
    shutil.copy2(ROOT / "manifest.webmanifest", OUTPUT / "manifest.webmanifest")
    shutil.copy2(ROOT / "service-worker.js", OUTPUT / "service-worker.js")
    shutil.copy2(ROOT / "data/iqra-ayahs/TANZIL-NOTICE.md", OUTPUT / "TANZIL-NOTICE.md")
    from build_iqra_offline_corpus import build_corpus
    build_corpus(
        ROOT / "docs/iqra/source-evidence/20270102/tanzil-uthmani-v1.1.txt",
        ROOT / "data/surahs.json",
        OUTPUT / "iqra-reader.json",
    )
    (OUTPUT / ".nojekyll").write_text("", encoding="utf-8")
    print("PASS: built dist/index.html, dist/workspace-governance.html, dist/assets/ and dist/.nojekyll")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
