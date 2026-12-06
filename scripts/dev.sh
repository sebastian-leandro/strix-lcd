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
  rm -rf "$ROOT/backend/build/dev"
fi

(cd "$ROOT/backend" && cmake --preset dev && cmake --build --preset dev && ctest --preset dev)
ln -sfn build/dev/compile_commands.json "$ROOT/backend/compile_commands.json"
exec "$ROOT/backend/build/dev/strix-lcd-daemon"
