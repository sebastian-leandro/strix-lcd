#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

BACKEND_ONLY=false
APP_ONLY=false
CLEAN=false

for arg in "$@"; do
  case "$arg" in
    --backend-only) BACKEND_ONLY=true ;;
    --app-only) APP_ONLY=true ;;
    --clean) CLEAN=true ;;
    *) echo "Unknown flag: $arg (valid: --backend-only, --app-only, --clean)"; exit 1 ;;
  esac
done

if ! $APP_ONLY; then
  if $CLEAN; then
    rm -rf "$ROOT/backend/build/release"
  fi
  (cd "$ROOT/backend" && cmake --preset release && cmake --build --preset release)
  ln -sfn build/release/compile_commands.json "$ROOT/backend/compile_commands.json"
  echo "Daemon binary: backend/build/release/strix-lcd-daemon"
fi

if ! $BACKEND_ONLY; then
  if $CLEAN; then
    rm -rf "$ROOT/app/build/release"
  fi
  (cd "$ROOT/app" && cmake --preset release && cmake --build --preset release)
  ln -sfn build/release/compile_commands.json "$ROOT/app/compile_commands.json"
  echo "App binary: app/build/release/strix-lcd (UI embedded from client/)"
fi
