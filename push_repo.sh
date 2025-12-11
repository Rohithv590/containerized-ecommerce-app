#!/usr/bin/env bash
set -e
REPO="containerized-ecommerce-app"
USER="Rohithv590"

if ! command -v gh >/dev/null 2>&1; then
  echo "gh CLI not found. Please install gh or create repo manually."
  exit 1
fi

gh repo create "$USER/$REPO" --public --source=. --remote=origin --push