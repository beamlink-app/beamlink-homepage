#!/bin/bash
#
# deploy.sh — deploys the BeamLink homepage + download artifacts to Cloudflare.
#
# What it does (Cloudflare Workers):
#   1. Builds the static site (bun run build → dist/)
#   2. Deploys dist/ as a Worker with static assets (wrangler deploy,
#      see wrangler.toml `assets`); no separate Pages project is used.
#   3. Uploads the release DMG (../MacApp/build/BeamLink-<VERSION>.dmg) to
#      Cloudflare R2 (bucket: beamlink-downloads, key: downloads/<file>)
#   4. Deploys the standalone download Worker (scripts/download-worker.ts) that
#      serves /download/* from R2, bound to the custom domain via a route.
#
# Single source of version: ../MacApp/Info.plist (matching make-dmg.sh). Run
# this AFTER `make dmg` in MacApp, which produces the DMG.
#
# Usage: scripts/deploy.sh
# Env:   CLOUDFLARE_PROJECT  Pages project name   (default beamlink-homepage)
#        R2_BUCKET           R2 bucket name        (default beamlink-downloads)
#        DOWNLOAD_WORKER     Worker name           (default beamlink-downloads)

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
HOMEPAGE_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
ROOT_DIR="$(cd "$HOMEPAGE_DIR/.." && pwd)"
MACAPP_DIR="${ROOT_DIR}/MacApp"

PAGES_PROJECT="${CLOUDFLARE_PROJECT:-beamlink-homepage}"
R2_BUCKET="${R2_BUCKET:-beamlink-downloads}"
DOWNLOAD_WORKER="${DOWNLOAD_WORKER:-beamlink-downloads}"
DOMAIN="${BEAMLINK_DOMAIN:-getbeamlink.com}"

# --- Version from Info.plist (single source, see make-dmg.sh) ----------------
PLIST="${MACAPP_DIR}/Info.plist"
VERSION="$(/usr/libexec/PlistBuddy -c 'Print :CFBundleShortVersionString' "$PLIST" 2>/dev/null || echo "")"
DMG_BASENAME="BeamLink-${VERSION}.dmg"
DMG_PATH="${MACAPP_DIR}/build/${DMG_BASENAME}"

echo "🌩  Cloudflare deploy — v${VERSION:-?} → Pages:${PAGES_PROJECT} / R2:${R2_BUCKET} / Worker:${DOWNLOAD_WORKER}"

# --- Auth ---------------------------------------------------------------------
if ! npx wrangler whoami 2>&1 | grep -qi "logged in"; then
    echo "❌ Not logged in to Cloudflare. Run: npx wrangler login"
    exit 1
fi

# --- 1. Build static site -----------------------------------------------------
echo "📦 Building static site…"
(cd "$HOMEPAGE_DIR" && bun run build)

# --- 2. Deploy site (Worker static assets) -----------------------------------
echo "🚀 Deploying static site (Worker assets): ${PAGES_PROJECT}…"
(cd "$HOMEPAGE_DIR" && npx wrangler deploy)

# --- 3. Upload DMG to R2 (--remote so it goes to the real bucket) --------------
if [ -f "$DMG_PATH" ]; then
    echo "⬆️   Uploading ${DMG_BASENAME} → R2 ${R2_BUCKET}/downloads/…"
    npx wrangler r2 object put --remote \
        "${R2_BUCKET}/downloads/${DMG_BASENAME}" --file "$DMG_PATH"
else
    echo "⚠️  ${DMG_PATH} not found — skipping R2 upload (run 'make dmg' in MacApp first)"
fi

# --- 4. Deploy download Worker + bind custom-domain route ----------------------
echo "⚙️   Deploying download Worker: ${DOWNLOAD_WORKER} …"
WORKER_TMP="$(mktemp -d)"
trap 'rm -rf "$WORKER_TMP"' EXIT
cat > "$WORKER_TMP/wrangler.toml" <<EOF
name = "${DOWNLOAD_WORKER}"
main = "download-worker.ts"
compatibility_date = "2025-01-01"

routes = [
  { pattern = "${DOMAIN}/download/*", zone_name = "${DOMAIN}" }
]

[[r2_buckets]]
binding = "BEAMLINK_DOWNLOADS"
bucket_name = "${R2_BUCKET}"
EOF
cp "$SCRIPT_DIR/download-worker.ts" "$WORKER_TMP/download-worker.ts"
(
    cd "$WORKER_TMP"
    npx wrangler deploy
)

# --- 5. IndexNow 알림 (Naver/Bing 즉시 재색인) --------------------------------
# 사이트가 live로 떠야 키 파일(public/<key>.txt)이 검증되므로 배포 뒤에 보낸다.
echo "📨 Notifying IndexNow…"
(cd "$HOMEPAGE_DIR" && node scripts/indexnow.mjs) || \
    echo "⚠️  IndexNow ping failed — 색인은 sitemap 제출로도 진행되니 재 실행만 해주세요."

echo ""
echo "✅ Deploy complete."
echo "   Site:   https://${PAGES_PROJECT}.pages.dev"
echo "   DMG:    https://${DOMAIN}/download/${DMG_BASENAME}"
echo "   appcast:${HOMEPAGE_DIR}/public/appcast.xml (published by make dmg)"