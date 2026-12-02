"""Repin retired Termux pool archives in the PM pin tables.

The pool deletes a package's previous archive whenever it rebuilds, so a pin
can rot silently until a payload build gets a 404. This is the same repair
pass as `pm update --termux`, called directly through pm.termux_libs so plain
Python works (no PM runtime activation needed):

    python scripts/ci/repin_termux_pins.py --check   # report only
    python scripts/ci/repin_termux_pins.py           # rewrite both JSON files

Replacement bytes are hashed and matched against the pool index before any
pin is written. A package the pool dropped entirely has no replacement to
verify, so it is reported and left alone for a human.
"""
from __future__ import annotations

import argparse
import sys
from pathlib import Path

# The runner/user invokes this by path, before any package is importable.
if __package__ in (None, ""):
    sys.path.insert(0, str(Path(__file__).resolve().parents[2]))

from pm import termux_libs
from pm.lock import Lockfile
from pm.paths import repo_root


def main(argv=None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true",
                        help="report retired pins without writing the tables")
    args = parser.parse_args(argv)

    root = repo_root()
    table_path = root / "pm" / termux_libs.TABLE_NAME
    lock_path = root / "pm" / "lock.json"
    table = termux_libs.load_table(table_path)
    lockfile = Lockfile(lock_path)

    total = len(termux_libs.pins(table, lockfile))
    stale = termux_libs.retired(table, lockfile, termux_libs.index())
    if not stale:
        print(f"termux pins: {total} rows still served by the pool")
        return 0

    unresolved = [entry for entry in stale if entry.replacement is None]
    width = max(len(entry.pin.name) for entry in stale)
    for entry in stale:
        if entry.replacement is None:
            print(f"{entry.pin.name:<{width}}  {entry.pin.version}: the pool no longer carries it")
        else:
            print(f"{entry.pin.name:<{width}}  {entry.pin.version} -> {entry.replacement.version}")

    if args.check:
        return 1

    applied = termux_libs.repair(table, lockfile, stale)
    if applied:
        termux_libs.save_table(table, table_path)
        lockfile.save()
        print(f"Repinned {applied} termux pins; review with `git diff -- pm/{termux_libs.TABLE_NAME} pm/lock.json`")
    return 1 if unresolved else 0


if __name__ == "__main__":
    raise SystemExit(main())
