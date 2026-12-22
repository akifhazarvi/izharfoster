#!/usr/bin/env bash
#
# indexnow-ping.sh — tell Bing (and Yandex, Seznam, Naver, Yep) which pages changed.
#
# Why: Bing only re-reads a page when it recrawls. IndexNow asks it to do that now.
# Google ignores IndexNow; it uses sitemap.xml <lastmod> (scripts/build-sitemap.sh).
#
# Run AFTER the push has deployed (Vercel serves the new HTML), from the repo root:
#   bash scripts/indexnow-ping.sh                 # pages changed in the last commit
#   bash scripts/indexnow-ping.sh abc123..HEAD    # pages changed in a commit range
#   bash scripts/indexnow-ping.sh --dry-run ...   # print the URLs, send nothing
#
# Only pages listed in sitemap.xml are sent, so internal pages and reports never go out.
# The key file is the one robots.txt declares: /36864c9bc2a84d3ab82c3601af63361e.txt

set -euo pipefail
cd "$(dirname "$0")/.."

HOST="izharfoster.com"
KEY="36864c9bc2a84d3ab82c3601af63361e"
DRY=0
if [[ "${1:-}" == "--dry-run" ]]; then DRY=1; shift; fi
RANGE="${1:-HEAD~1..HEAD}"

urls=()
while IFS= read -r f; do
  [[ -f "$f" ]] || continue
  p="${f%.html}"
  [[ "$p" == "index" ]] && p=""
  p="${p%/index}"
  u="https://${HOST}/${p}"
  u="${u%/}"; [[ -z "$p" ]] && u="https://${HOST}/"
  grep -q "<loc>${u}</loc>" sitemap.xml && urls+=("$u")
done < <(git diff --name-only "$RANGE" -- '*.html')

if [[ ${#urls[@]} -eq 0 ]]; then echo "No sitemap pages changed in $RANGE."; exit 0; fi
printf '%s\n' "${urls[@]}"
echo "${#urls[@]} URL(s) from $RANGE"
[[ $DRY -eq 1 ]] && exit 0

list=$(printf '"%s",' "${urls[@]}"); list="[${list%,}]"
body="{\"host\":\"${HOST}\",\"key\":\"${KEY}\",\"keyLocation\":\"https://${HOST}/${KEY}.txt\",\"urlList\":${list}}"
code=$(curl -s -o /dev/null -w "%{http_code}" -X POST "https://api.indexnow.org/indexnow" \
  -H "Content-Type: application/json; charset=utf-8" --data "$body")
echo "IndexNow HTTP $code (200/202 = accepted; 403 = key file not found; 422 = URL not on host)"
[[ "$code" == "200" || "$code" == "202" ]]
