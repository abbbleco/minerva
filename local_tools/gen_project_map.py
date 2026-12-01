#!/usr/bin/env python3
"""Regenerate MAP.md (full tree) and MAP.index.md (directories only).

Writes both files to the project root. The index is the token-efficient version
meant to be read at the start of a chat; the full map stays on disk for on-demand
lookups. Reads directory listings only; never opens a file's contents.

Usage (from anywhere):
    python local_tools/gen_project_map.py
"""

import os
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUTPUT = ROOT / "MAP.md"
INDEX_OUTPUT = ROOT / "MAP.index.md"

# Directories never descended into (see AGENTS.md Rule 5 + tooling noise).
SKIP_DIRS = {
    "build",
    "android",
    "ios",
    ".dart_tool",
    ".git",
    ".idea",
    ".vscode",
    ".workbuddy",
    ".workbuddy-ai",
    "node_modules",
    ".gradle",
    # Python / tooling caches, virtualenvs and CI metadata.
    "__pycache__",
    ".pytest_cache",
    ".pytest-cache",
    ".mypy_cache",
    ".ruff_cache",
    ".hypothesis",
    ".tox",
    ".nox",
    ".eggs",
    ".ipynb_checkpoints",
    ".venv",
    "venv",
    "env",
    ".hermes",
    ".github",
    ".turbo",
    ".next",
    ".nuxt",
    ".svelte-kit",
    ".cache",
    ".parcel-cache",
    ".yarn",
    ".pnpm-store",
    "coverage",
    "htmlcov",
    "dist",
    # Ignored by .gitignore: local tooling / editor state.
    ".direnv",
    ".nix-stamps",
    ".docusaurus",
    ".netlify",
    ".vercel",
    ".nyc_output",
    ".pnp",
    ".cache-loader",
    ".history",
    ".windsurf",
    ".claude",
    ".kilocode",
    ".cursor",
    ".gemini",
    ".zed",
    ".worktrees",
    # Ignored by .gitignore: Minerva runtime state that only exists in flat installs.
    ".hermes-docker",
    ".hermes-runtime",
    ".hermes-sandbox",
    ".notebooklm-home",
    ".notebooklm-cli-venv",
    ".notebooklm-playwright",
    ".pip-cache",
    ".uv-cache",
    ".probe-home",
    # Ignored by .gitignore: generated scratch / vendored tool trees.
    "_pycache__",
    "venv.old",
    "MagicMock",
    "browser-use",
    "agent-browser",
    "mini-swe-agent",
    "models-dev-upstream",
    "wandb",
    "blob-report",
    "playwright-report",
    "test-results",
    "testlogs",
    "temp_vision_images",
    "web_dist",
    "ignored",
    "infographic",
    "infographics",
    "infografico",
    "infograficos",
}

# Files that are pure noise in a map.
SKIP_FILES = {
    ".DS_Store",
    "Desktop.ini",
    "Thumbs.db",
    "ehthumbs.db",
    # Ignored by .gitignore: environment / local secrets.
    ".env",
    ".op.env",
    ".env.local",
    ".env.development",
    ".env.test",
    ".env.production",
    ".env.keys",
    ".env.development.local",
    ".env.test.local",
    ".env.production.local",
    # Ignored by .gitignore: generated markers, locks and build output.
    ".bytecode-fingerprint",
    ".bytecode-fingerprint.tmp",
    ".hermes-bootstrap-complete",
    ".lazy-refresh-incomplete",
    ".update-incomplete",
    ".update-incomplete.lock",
    ".web_ui_build.lock",
    ".install_method",
    ".mcp.json",
    "opencode.json",
    "install-stamp.json",
    "test_durations.json",
    "cli-config.yaml",
    "compose.hermes.local.yml",
    ".release_notes.md",
    ".skills_prompt_snapshot.json",
    ".tauri-note",
    ".photon-npm-error.log",
    "log.txt",
    "share-codes.txt",
    "next-env.d.ts",
    "vite.config.js",
    "vite.config.d.ts",
    # The generated maps themselves — keep them out of their own file lists.
    "MAP.md",
    "MAP.index.md",
}

# Ignored file suffixes (compiled bytecode, tsc artifacts and backups).
SKIP_FILE_SUFFIXES = (".pyc", ".pyo", ".tsbuildinfo", ".bak")

# How many directory levels to descend into, per top-level folder.
# Anything not listed gets DEFAULT_CAP.
DEPTH_CAP = {
    "third_party": 3,  # 1333 vendored files across 9 packages
}
DEFAULT_CAP = 99

HEADER = """# LAMAT App — Project Map

Full-depth directory tree of the Flutter app root, generated from directory listings only
(no file contents are read). `# N files` is a recursive file count per directory.

**Generated file — do not hand-edit.** Regenerate with:

```bash
python tools/gen_project_map.py
```

Excluded on purpose (AGENTS.md Rule 5): `build/`, `android/`, `ios/`, `.dart_tool/`, `.git/`,
`.idea/`, `.vscode/`, `.workbuddy*/`, plus tooling noise — Python caches (`__pycache__/`,
`.pytest_cache/`, `.mypy_cache/`, `.ruff_cache/`), virtualenvs (`.venv/`, `venv/`, `env/`),
and CI/config dirs (`.github/`, `.hermes/`, `.turbo/`, `.next/`, ...). Paths ignored by
`.gitignore` (runtime state, build output, local secrets, tsc/vite artifacts) are excluded
too. `third_party/` is capped at {tp_cap} levels deep.

```
"""

# Compact index: directories only, ASCII glyphs (cheaper to tokenize than box drawing).
INDEX_HEADER = """# Minerva — Compact Project Index

Directory tree only (no files). Top-level `# N files` is a recursive file count.
This is the map to read at the start of a chat; open `MAP.md` only when file-level
detail is needed. Generated from directory listings only — no file contents are read.

**Generated file — do not hand-edit.** Regenerate with:

```bash
python local_tools/gen_project_map.py
```

```
"""


def is_skipped_file(name: str) -> bool:
    return name in SKIP_FILES or name.endswith(SKIP_FILE_SUFFIXES)


def count_files(path: Path) -> int:
    total = 0
    for _dirpath, dirnames, filenames in os.walk(path):
        dirnames[:] = [d for d in dirnames if d not in SKIP_DIRS]
        total += sum(1 for name in filenames if not is_skipped_file(name))
    return total


def subdir_count(path: Path) -> int:
    try:
        return len([d for d in path.iterdir()
                    if d.is_dir() and d.name not in SKIP_DIRS])
    except OSError:
        return 0


def walk(path: Path, prefix: str, remaining: int, lines: list, *,
         include_files: bool = True, ascii_tree: bool = False,
         top_counts_only: bool = False) -> None:
    """Append `path`'s children to `lines`. `remaining` = further dir levels allowed."""
    try:
        entries = sorted(path.iterdir(), key=lambda p: p.name)
    except OSError:
        return

    dirs = [e for e in entries if e.is_dir() and e.name not in SKIP_DIRS]
    files = ([e for e in entries if e.is_file() and not is_skipped_file(e.name)]
             if include_files else [])

    items = [(d, True) for d in dirs] + [(f, False) for f in files]
    for index, (entry, is_dir) in enumerate(items):
        last = index == len(items) - 1
        if ascii_tree:
            branch = "`- " if last else "|- "
            child_prefix = prefix + "  "
        else:
            branch = "└── " if last else "├── "
            child_prefix = prefix + ("    " if last else "│   ")

        if is_dir:
            n = count_files(entry)
            sub = subdir_count(entry)
            label = f"{entry.name}/"
            if n and (not top_counts_only or prefix == ""):
                label += f"   # {n} files" + (f", {sub} dirs" if sub else "")
            if remaining <= 1:
                lines.append(prefix + branch + label + "  (not expanded)")
            else:
                lines.append(prefix + branch + label)
                child_remaining = remaining - 1
                if prefix == "":  # top-level folder: honour its own cap
                    child_remaining = DEPTH_CAP.get(entry.name, DEFAULT_CAP)
                walk(entry, child_prefix, child_remaining, lines,
                     include_files=include_files, ascii_tree=ascii_tree,
                     top_counts_only=top_counts_only)
        else:
            lines.append(prefix + branch + entry.name)


def write_output(path: Path, header: str, lines: list) -> None:
    body = header + "\n".join(lines) + "\n```\n"
    path.write_text(body, encoding="utf-8", newline="\n")
    print(f"wrote {path} ({len(lines)} tree lines, {len(body.encode('utf-8'))} bytes)")


def main() -> None:
    full = ["app/"]
    walk(ROOT, "", DEFAULT_CAP, full)
    write_output(OUTPUT, HEADER.format(tp_cap=DEPTH_CAP["third_party"]), full)

    index = ["app/"]
    walk(ROOT, "", DEFAULT_CAP, index,
         include_files=False, ascii_tree=True, top_counts_only=True)
    write_output(INDEX_OUTPUT, INDEX_HEADER, index)


if __name__ == "__main__":
    main()
