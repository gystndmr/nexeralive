#!/usr/bin/env bash
# NEXERA otomatik güncelleme (kur.sh tarafından /usr/local/bin/nexeralive-guncelle olarak kurulur; 3 dakikada bir çalışır)
# GitHub'daki depodan: index.html + www/ (rehber sayfaları, sitemap, görseller) → site; api/server.js → API; bu betiğin kendisi.
set -euo pipefail
BASE=/opt/nexeralive; WWW=$BASE/www
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
if curl -fsSL --max-time 60 "https://codeload.github.com/gystndmr/nexeralive/tar.gz/refs/heads/main" -o "$T/r.tgz" && tar xzf "$T/r.tgz" -C "$T" && [ -d "$T/nexeralive-main" ]; then
  R=$T/nexeralive-main
  # site
  if [ -s "$R/index.html" ] && grep -q "NEXERA" "$R/index.html"; then
    mkdir -p "$T/site"; cp "$R/index.html" "$T/site/"; [ -d "$R/www" ] && cp -r "$R/www/." "$T/site/"
    if ! diff -rq "$T/site" "$WWW" >/dev/null 2>&1; then
      cp -r "$T/site/." "$WWW/"; chmod -R a+rX "$WWW"; echo "$(date -Is) site güncellendi"
    fi
  fi
  # api
  if [ -s "$R/api/server.js" ] && grep -q "createServer" "$R/api/server.js" && ! cmp -s "$R/api/server.js" "$BASE/api/server.js"; then
    install -m 644 "$R/api/server.js" "$BASE/api/server.js"; docker restart nexeralive-api >/dev/null 2>&1 || true; echo "$(date -Is) api güncellendi"
  fi
  # bu betik
  if [ -s "$R/guncelle.sh" ] && grep -q "nexeralive" "$R/guncelle.sh" && bash -n "$R/guncelle.sh" && ! cmp -s "$R/guncelle.sh" /usr/local/bin/nexeralive-guncelle; then
    install -m 755 "$R/guncelle.sh" /usr/local/bin/nexeralive-guncelle; echo "$(date -Is) güncelleyici güncellendi"
  fi
  # Caddy ayarı (ayar/nexeralive.caddy): yalnızca NEXERA'nın kendi ek dosyası değişir, HALLET'in ana Caddyfile'ına
  # ve diğer sitelere dokunulmaz. Dosya elle değiştirilmişse (bilinen biçimlerden biri değilse) hiç dokunulmaz.
  # Yeni ayar doğrulanamaz ya da yeniden yüklenemezse eski dosya geri konur.
  CADDY=$(docker ps --format '{{.Names}}' | grep -i caddy | head -1 || true)
  if [ -n "$CADDY" ] && [ -s "$R/ayar/nexeralive.caddy" ]; then
    EK=$(docker inspect -f '{{range .Mounts}}{{if eq .Destination "/etc/caddy/ek"}}{{.Source}}{{end}}{{end}}' "$CADDY" || true); F="$EK/nexeralive.caddy"
    if [ -n "$EK" ] && [ -f "$F" ]; then
      P=$(grep -o 'reverse_proxy 127.0.0.1:[0-9]*' "$F" | grep -v ':8091' | head -1 | cut -d: -f2 || true)
      if [ -n "$P" ]; then
        sed "s/__PORT__/$P/g" "$R/ayar/nexeralive.caddy" > "$T/yeni.caddy"
        printf 'nexeralive.com {\n    encode gzip\n    handle /api/* {\n        reverse_proxy 127.0.0.1:8091\n    }\n    handle {\n        reverse_proxy 127.0.0.1:%s\n    }\n}\nwww.nexeralive.com {\n    redir https://nexeralive.com{uri} permanent\n}\n' "$P" > "$T/v1.caddy"
        printf 'nexeralive.com, www.nexeralive.com {\n    encode gzip\n    handle /api/* {\n        reverse_proxy 127.0.0.1:8091\n    }\n    handle {\n        reverse_proxy 127.0.0.1:%s\n    }\n}\n' "$P" > "$T/v0.caddy"
        if ! cmp -s "$T/yeni.caddy" "$F"; then
          if grep -q "nexera-ayar" "$F" || cmp -s "$F" "$T/v1.caddy" || cmp -s "$F" "$T/v0.caddy"; then
            cp "$F" "$BASE/nexeralive.caddy.yedek"; cp "$T/yeni.caddy" "$F"
            if docker exec "$CADDY" caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile >/dev/null 2>&1 && docker exec "$CADDY" caddy reload --config /etc/caddy/Caddyfile --adapter caddyfile >/dev/null 2>&1; then
              echo "$(date -Is) caddy ayarı güncellendi ($(head -1 "$F"))"
            else
              cp "$BASE/nexeralive.caddy.yedek" "$F"; docker exec "$CADDY" caddy reload --config /etc/caddy/Caddyfile --adapter caddyfile >/dev/null 2>&1 || true
              echo "$(date -Is) caddy ayarı doğrulanamadı, eski ayar geri kondu"
            fi
          else
            echo "$(date -Is) caddy ek dosyası elle değiştirilmiş; dokunulmadı"
          fi
        fi
      fi
    fi
  fi
else
  # yedek yol: yalnızca index.html
  curl -fsSL "https://raw.githubusercontent.com/gystndmr/nexeralive/main/index.html?t=$(date +%s)" -o "$T/i.html" || exit 0
  if [ -s "$T/i.html" ] && grep -q "NEXERA" "$T/i.html" && ! cmp -s "$T/i.html" "$WWW/index.html"; then install -m 644 "$T/i.html" "$WWW/index.html"; echo "$(date -Is) site güncellendi (yedek yol)"; fi
fi
