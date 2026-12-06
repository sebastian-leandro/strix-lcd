#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

CLEAN=false

for arg in "$@"; do
  case "$arg" in
    --clean) CLEAN=true ;;
    *) echo "Unknown flag: $arg (valid: --clean)"; exit 1 ;;
  esac
done

if $CLEAN; then
  rm -rf "$ROOT/backend/build/release"
fi

(cd "$ROOT/backend" && cmake --preset release && cmake --build --preset release)
ln -sfn build/release/compile_commands.json "$ROOT/backend/compile_commands.json"
echo "Daemon binary: backend/build/release/strix-lcd-daemon"
