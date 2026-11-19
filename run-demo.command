#!/bin/bash
# Aligned With Heaven — local demo launcher (macOS / Linux)
set -euo pipefail

cd "$(dirname "$0")"

echo "=========================================="
echo "  Aligned With Heaven - Local Demo"
echo "=========================================="
echo

if ! command -v node >/dev/null 2>&1; then
  echo "ERROR: Node.js was not found on PATH."
  echo "Please install the LTS version from https://nodejs.org"
  echo "then double-click run-demo.command again."
  read -r -p "Press Enter to close this window..."
  exit 1
fi
if ! command -v npm >/dev/null 2>&1; then
  echo "ERROR: npm was not found on PATH (it ships with Node.js)."
  echo "Reinstall Node.js LTS from https://nodejs.org"
  read -r -p "Press Enter to close this window..."
  exit 1
fi

if [ ! -d "node_modules" ]; then
  echo "First-time setup: installing dependencies (this can take a minute)..."
  npm install
else
  echo "Dependencies already installed - skipping npm install."
fi

echo
echo "Starting the local site at http://localhost:4321"
echo "Leave this window open while you use the site."
echo "Press Ctrl+C in this window to stop the server."
echo

# Open the browser a few seconds after the server starts.
(
  sleep 4
  if command -v open >/dev/null 2>&1; then
    open "http://localhost:4321"
  elif command -v xdg-open >/dev/null 2>&1; then
    xdg-open "http://localhost:4321"
  fi
) &

npm run dev
