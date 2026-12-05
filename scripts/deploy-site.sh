#!/bin/sh
# 덱을 빌드해 Tangled 레포의 site 브랜치에 올립니다. Tangled Sites가 이 브랜치의 루트를
# https://kecan0406.tngl.sh/githits-kr-slide/ 로 서빙합니다(Settings → Sites: site 브랜치, /, Sub-path).
set -eu

remote_url=$(git remote get-url tangled)
rev=$(git rev-parse --short HEAD)
out=$(mktemp -d)
trap 'rm -rf "$out"' EXIT

pnpm exec slidev build --base /githits-kr-slide/ --out "$out"

cd "$out"
git init -q -b site
git add -A
git commit -q -m "deploy: $rev"
git push -f "$remote_url" site
