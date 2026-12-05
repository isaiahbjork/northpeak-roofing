#!/bin/bash
# Builds and publishes to GitHub Pages: source -> main, dist -> gh-pages (repo northpeak-roofing).
set -e
REPO=northpeak-roofing
DIR=$(cd "$(dirname "$0")/.." && pwd)
cd "$DIR" && npm run build >/dev/null
OWNER=$(gh api user -q .login)
gh repo view "$OWNER/$REPO" >/dev/null 2>&1 || gh repo create "$REPO" --public --description "Northpeak Roofing & Exteriors: roofing website, Twin Cities" >/dev/null
gh repo edit "$OWNER/$REPO" --description "Northpeak Roofing & Exteriors: roofing website, Twin Cities" >/dev/null
SRC=$(mktemp -d); OUT=$(mktemp -d)
rsync -a --exclude .git --exclude node_modules --exclude dist --exclude '*.mp4' --exclude 'shot-*.png' --exclude cover.png --exclude 'JUDGE_*.md' --exclude upwork.md --exclude photos-incoming "$DIR"/ "$SRC"/
cd "$SRC" && git init -q -b main && git add -A && git commit -qm "Update site" && git remote add origin "https://github.com/$OWNER/$REPO.git" && git push -qf origin main
cp -R "$DIR"/dist/. "$OUT"/ && touch "$OUT/.nojekyll"
cd "$OUT" && git init -q -b gh-pages && git add -A && git commit -qm "Deploy" && git remote add origin "https://github.com/$OWNER/$REPO.git" && git push -qf origin gh-pages
gh api -X POST "repos/$OWNER/$REPO/pages" -f "source[branch]=gh-pages" -f "source[path]=/" >/dev/null 2>&1 || gh api -X PUT "repos/$OWNER/$REPO/pages" -f "source[branch]=gh-pages" -f "source[path]=/" >/dev/null 2>&1 || true
rm -rf "$SRC" "$OUT"
echo "https://$OWNER.github.io/$REPO/"
