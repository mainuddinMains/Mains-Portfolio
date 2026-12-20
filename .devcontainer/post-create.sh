#!/usr/bin/env bash
# Runs once after the dev container / Codespace is created (postCreateCommand).
# Fails loudly if Node does not match .nvmrc, then installs from the lockfile.
set -euo pipefail

expected="$(tr -d '[:space:]v' < .nvmrc)"
expected_major="${expected%%.*}"
actual="$(node --version 2>/dev/null || echo "none")"
actual_major="${actual#v}"
actual_major="${actual_major%%.*}"

if [[ "${actual_major}" != "${expected_major}" ]]; then
  echo "ERROR: Node ${actual} is active, but .nvmrc pins Node ${expected}." >&2
  echo "Rebuild the container (Command Palette → 'Codespaces: Rebuild Container')." >&2
  exit 1
fi

echo "Node ${actual} matches .nvmrc (${expected})."
npm ci
