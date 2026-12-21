#!/usr/bin/env bash
#
# build-sitemap.sh — regenerate sitemap.xml with per-URL <lastmod> from git.
#
# Why: Google increasingly ignores <lastmod> when every URL declares the same
# date — the field carries no signal. Per-file git mtime gives Google an honest
# crawl-prioritisation signal: pages we actually edit get re-crawled sooner.
#
# Run: bash scripts/build-sitemap.sh
# Wired into Vercel deploys via package.json "vercel-build".

set -euo pipefail

cd "$(dirname "$0")/.."

ROOT="https://izharfoster.com"
TODAY=$(date +%F)

# Manifest: file_path|url_path
# Order: core hubs → city pages → services → tools → projects → blog
# Order only. Pages missing from this list are appended automatically below, so a
# new page can never drop out of the live sitemap. Do not hand-edit sitemap.xml:
# every Vercel deploy overwrites it with this script's output.
MANIFEST=(
  "index.html|/"
  "about.html|/about"
  "contact.html|/contact"
  "clients.html|/clients"
  "projects.html|/projects"
  "faqs.html|/faqs"
  "solutions.html|/solutions"
  "industries.html|/industries"
  "blog.html|/blog"
  "certifications.html|/certifications"

  "cold-storage-lahore.html|/cold-storage-lahore"
  "cold-storage-karachi.html|/cold-storage-karachi"
  "cold-storage-islamabad.html|/cold-storage-islamabad"
  "cold-storage-near-me.html|/cold-storage-near-me"
  "sandwich-panels.html|/sandwich-panels"

  "services/cold-stores.html|/services/cold-stores"
  "services/pir-sandwich-panels.html|/services/pir-sandwich-panels"
  "services/refrigeration-systems.html|/services/refrigeration-systems"
  "services/ca-stores.html|/services/ca-stores"
  "services/insulated-doors.html|/services/insulated-doors"
  "services/prefabricated-structures.html|/services/prefabricated-structures"
  "services/refrigerated-vehicles.html|/services/refrigerated-vehicles"
  "services/pharmaceutical-cold-storage.html|/services/pharmaceutical-cold-storage"
  "services/cold-storage-meat-poultry.html|/services/cold-storage-meat-poultry"
  "services/cold-storage-fruit-vegetables.html|/services/cold-storage-fruit-vegetables"
  "services/cold-storage-dairy.html|/services/cold-storage-dairy"
  "services/banana-ripening-rooms.html|/services/banana-ripening-rooms"
  "services/potato-onion-cold-storage.html|/services/potato-onion-cold-storage"
  "services/walk-in-cold-rooms.html|/services/walk-in-cold-rooms"
  "services/blast-freezers.html|/services/blast-freezers"
  "services/industrial-refrigeration-ammonia-glycol.html|/services/industrial-refrigeration-ammonia-glycol"
  "services/commercial-refrigeration-rack-systems.html|/services/commercial-refrigeration-rack-systems"
  "services/cdu-refrigeration-systems.html|/services/cdu-refrigeration-systems"
  "services/industrial-commercial-ca-stores.html|/services/industrial-commercial-ca-stores"
  "services/marine-boat-cold-storage.html|/services/marine-boat-cold-storage"
  "services/cold-storage-saudi-arabia.html|/services/cold-storage-saudi-arabia"

  "tools.html|/tools"
  "tools/cost-calculator.html|/tools/cost-calculator"
  "tools/load-calculator.html|/tools/load-calculator"
  "tools/energy-cost.html|/tools/energy-cost"
  "tools/capacity-planner.html|/tools/capacity-planner"
  "tools/condenser-sizing.html|/tools/condenser-sizing"
  "tools/refrigerant-charge.html|/tools/refrigerant-charge"
  "tools/a2l-room-area.html|/tools/a2l-room-area"
  "tools/ca-atmosphere.html|/tools/ca-atmosphere"
  "tools/panel-price.html|/tools/panel-price"
  "tools/door-price.html|/tools/door-price"
  "tools/roi-payback.html|/tools/roi-payback"
  "tools/walkin-builder.html|/tools/walkin-builder"
  "tools/concept-wizard.html|/tools/concept-wizard"

  "projects/tccec-coca-cola-lahore.html|/projects/tccec-coca-cola-lahore"
  "projects/naubahar-bottling-gujranwala.html|/projects/naubahar-bottling-gujranwala"
  "projects/connect-logistics-karachi.html|/projects/connect-logistics-karachi"
  "projects/haier-lab-lahore.html|/projects/haier-lab-lahore"
  "projects/usaid-banana-ripening-sindh.html|/projects/usaid-banana-ripening-sindh"
  "projects/sharaf-logistics-lahore.html|/projects/sharaf-logistics-lahore"
  "projects/iceland-cold-chain-lahore.html|/projects/iceland-cold-chain-lahore"
  "projects/hac-agri-ca-store-phool-nagar.html|/projects/hac-agri-ca-store-phool-nagar"
  "projects/gourmet-ice-cream-lahore.html|/projects/gourmet-ice-cream-lahore"
  "projects/emirates-logistics-lahore.html|/projects/emirates-logistics-lahore"
  "projects/metro-ravi-lahore.html|/projects/metro-ravi-lahore"
  "projects/united-snacks-lahore.html|/projects/united-snacks-lahore"
  "projects/oye-hoye-chips-lahore.html|/projects/oye-hoye-chips-lahore"
  "projects/engro-milk-collection-centre.html|/projects/engro-milk-collection-centre"

  "blog/cold-storage-cost-pakistan-2026-buyers-guide.html|/blog/cold-storage-cost-pakistan-2026-buyers-guide"
  "blog/blast-freezer-vs-blast-chiller-pakistan-guide.html|/blog/blast-freezer-vs-blast-chiller-pakistan-guide"
  "blog/cold-storage-solutions-pakistan-demand-rising.html|/blog/cold-storage-solutions-pakistan-demand-rising"
  "blog/refrigeration-systems-cold-chain-pakistan.html|/blog/refrigeration-systems-cold-chain-pakistan"
  "blog/ca-stores-game-changer-pakistan-agriculture.html|/blog/ca-stores-game-changer-pakistan-agriculture"
  "blog/pir-panels-thermal-efficiency-smart-building.html|/blog/pir-panels-thermal-efficiency-smart-building"
  "blog/insulated-doors-energy-efficiency-cold-storage.html|/blog/insulated-doors-energy-efficiency-cold-storage"
  "blog/cold-storage-pakistan-export-growth.html|/blog/cold-storage-pakistan-export-growth"
  "blog/green-refrigeration-energy-carbon-footprint.html|/blog/green-refrigeration-energy-carbon-footprint"
  "blog/prefabricated-structures-smart-construction-pakistan.html|/blog/prefabricated-structures-smart-construction-pakistan"
  "blog/insulated-industrial-doors-types-benefits-guide.html|/blog/insulated-industrial-doors-types-benefits-guide"
  "blog/how-to-start-cold-storage-business-pakistan-cost-roi.html|/blog/how-to-start-cold-storage-business-pakistan-cost-roi"
  "blog/cold-room-design-build-guide-pakistan.html|/blog/cold-room-design-build-guide-pakistan"
  "blog/puf-vs-eps-vs-pir-sandwich-panels-pakistan.html|/blog/puf-vs-eps-vs-pir-sandwich-panels-pakistan"
  "blog/refrigerated-truck-sizing-pakistan-zanotti-thermo-king.html|/blog/refrigerated-truck-sizing-pakistan-zanotti-thermo-king"
  "blog/solar-cold-storage-fishing-boats-pakistan.html|/blog/solar-cold-storage-fishing-boats-pakistan"
  "blog/stop-losing-your-catch-boat-cold-storage.html|/blog/stop-losing-your-catch-boat-cold-storage"

  "team/muhammad-anwar.html|/team/muhammad-anwar"
  "team/muhammad-musa.html|/team/muhammad-musa"
)

# Append any page not listed above (the noindex check in the loop still applies).
LISTED=" "
for entry in "${MANIFEST[@]}"; do LISTED="$LISTED${entry%|*} "; done
for file in *.html services/*.html tools/*.html projects/*.html blog/*.html team/*.html; do
  [ -f "$file" ] || continue
  case "$file" in google*.html) continue ;; esac
  case "$LISTED" in *" $file "*) continue ;; esac
  MANIFEST+=("$file|/${file%.html}")
done

OUT=sitemap.xml
COUNT=0

{
  printf '<?xml version="1.0" encoding="UTF-8"?>\n'
  printf '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
  for entry in "${MANIFEST[@]}"; do
    file="${entry%|*}"
    url="${entry#*|}"

    # Sanity check: file must exist and not be noindex'd.
    if [ ! -f "$file" ]; then
      printf "WARN: missing file %s — skipped\n" "$file" >&2
      continue
    fi
    if grep -q 'name="robots"[^>]*noindex' "$file"; then
      printf "WARN: %s is noindex — skipped\n" "$file" >&2
      continue
    fi

    # Per-URL mtime from git; falls back to today for un-tracked files.
    lastmod=$(git log -1 --format=%cs -- "$file" 2>/dev/null || true)
    [ -z "$lastmod" ] && lastmod="$TODAY"

    printf '  <url><loc>%s%s</loc><lastmod>%s</lastmod></url>\n' "$ROOT" "$url" "$lastmod"
    COUNT=$((COUNT + 1))
  done
  printf '</urlset>\n'
} > "$OUT"

printf "Wrote %s with %d URLs\n" "$OUT" "$COUNT"
