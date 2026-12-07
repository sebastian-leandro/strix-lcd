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

PIDS=()
cleanup() {
  for pid in ${PIDS[@]+"${PIDS[@]}"}; do
    kill "$pid" 2>/dev/null || true
  done
  wait 2>/dev/null || true
  if ! $APP_ONLY; then
    "$ROOT/backend/build/dev/strix-lcd-daemon" --release || true
  fi
}
trap cleanup EXIT

if ! $APP_ONLY; then
  if $CLEAN; then
    rm -rf "$ROOT/backend/build/dev"
  fi

  (cd "$ROOT/backend" && cmake --preset dev && cmake --build --preset dev && ctest --preset dev)
  ln -sfn build/dev/compile_commands.json "$ROOT/backend/compile_commands.json"
  "$ROOT/backend/build/dev/strix-lcd-daemon" &
  PIDS+=("$!")
fi

if ! $BACKEND_ONLY; then
  if $CLEAN; then
    rm -rf "$ROOT/app/build/dev"
  fi

  (cd "$ROOT/client" && pnpm install --silent && pnpm test)
  (cd "$ROOT/client" && exec pnpm dev) &
  PIDS+=("$!")

  (cd "$ROOT/app" && cmake --preset dev && cmake --build --preset dev && ctest --preset dev)
  ln -sfn build/dev/compile_commands.json "$ROOT/app/compile_commands.json"
  "$ROOT/app/build/dev/strix-lcd" &
  PIDS+=("$!")
fi

wait -n
