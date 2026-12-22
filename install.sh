#!/usr/bin/env bash
#
# Hiyoka Panel - tema neo-brutalist untuk Pterodactyl Panel
# https://github.com/Bayy-Dev/hiyoka-panel
#
#   install.sh install   [--name "Nama"] [--logo file|url] [--dir /path] [--yes] [--force]
#   install.sh uninstall [--dir /path] [--yes]
#   install.sh status    [--dir /path]
#
set -Eeuo pipefail

THEME_VERSION="1.0.1"
PANEL_VERSION="1.15.3"
REPO="Bayy-Dev/hiyoka-panel"
REF="${HIYOKA_REF:-main}"
BACKUP_ROOT="${HIYOKA_BACKUP_DIR:-/var/backups/hiyoka-panel}"

ACTION=""; DIR="/var/www/pterodactyl"; NAME=""; LOGO=""; YES=0; FORCE=0
TMP=""; BACKUP=""; CHANGING=0; FRESH_BACKUP=0

if [ -t 1 ]; then Y=$'\e[1;33m'; B=$'\e[1;34m'; R=$'\e[1;31m'; G=$'\e[1;32m'; N=$'\e[0m'; else Y=""; B=""; R=""; G=""; N=""; fi
say()  { echo "${B}==>${N} $*"; }
ok()   { echo "${G} ok${N} $*"; }
warn() { echo "${Y}  !${N} $*" >&2; }
die()  { echo "${R}Gagal:${N} $*" >&2; exit 1; }
usage() { cat <<U
Hiyoka Panel $THEME_VERSION, untuk Pterodactyl $PANEL_VERSION

  install      pasang atau perbarui tema
  uninstall    balikin tampilan panel seperti sebelum dipasang
  status       cek tema terpasang atau belum

Opsi:
  --name "Nama"    nama panel (bawaan: Hiyoka Panel)
  --logo FILE|URL  ganti logo dan favicon (PNG, JPG, atau WebP)
  --dir PATH       folder panel (bawaan: /var/www/pterodactyl)
  --yes            jangan tanya apa-apa, cocok buat bot
  --force          tetap pasang walau file panel sudah pernah diubah
U
}

while [ $# -gt 0 ]; do
    case "$1" in
        install|uninstall|status) ACTION="$1" ;;
        --name|--logo|--dir) { [ $# -ge 2 ] && [ -n "$2" ]; } || die "$1 butuh isi."
            case "$1" in --name) NAME="$2" ;; --logo) LOGO="$2" ;; --dir) DIR="$2" ;; esac; shift ;;
        --yes|-y) YES=1 ;;
        --force) FORCE=1 ;;
        --help|-h) usage; exit 0 ;;
        *) usage; die "opsi tidak dikenal: $1" ;;
    esac
    shift
done

can_ask() { [ "$YES" = 0 ] && { : </dev/tty; } 2>/dev/null; }
confirm() { # tanya y/n; tanpa terminal hanya lanjut kalau --yes
    [ "$YES" = 1 ] && return 0
    can_ask || die "tidak ada terminal untuk bertanya. Tambahkan --yes."
    local a; read -rp "$1 [y/N] " a </dev/tty; [[ "$a" =~ ^[Yy]$ ]]
}
panel_version() { sed -n "s/.*'version' => '\([^']*\)'.*/\1/p" "$DIR/config/app.php" | head -1; }
theme_present() { grep -q 'css/hiyoka\.css' "$DIR/resources/views/layouts/admin.blade.php" 2>/dev/null; }
as_web() { ( cd "$DIR" && runuser -u "$WEB_USER" -- "$@" ); }
panel_php() { # jalankan potongan PHP di dalam aplikasi panel
    as_web env HIYOKA_NAME="${HIYOKA_NAME:-}" php -r 'require "vendor/autoload.php"; $app = require "bootstrap/app.php"; $app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap(); $s = $app->make(Pterodactyl\Contracts\Repository\SettingsRepositoryInterface::class); '"$1"
}
clear_cache() { as_web php artisan view:clear >/dev/null; as_web php artisan queue:restart >/dev/null || true; }

check_panel() {
    [ "$(id -u)" = 0 ] || die "jalankan sebagai root (pakai sudo)."
    DIR="$(realpath -m -- "$DIR")"
    { [ -f "$DIR/artisan" ] && [ -f "$DIR/config/app.php" ]; } || die "panel Pterodactyl tidak ketemu di $DIR. Pakai --dir."
    local c; for c in php tar runuser sha256sum; do command -v "$c" >/dev/null || die "butuh perintah '$c'."; done
    WEB_USER="$(stat -c %U "$DIR/storage")"; WEB_GROUP="$(stat -c %G "$DIR/storage")"
    BACKUP="$BACKUP_ROOT/$(echo "${DIR#/}" | tr '/' '_')"
}

restore() { # balikin file dari backup
    local f
    gzip -t "$BACKUP/files.tar.gz" || return 1
    while IFS= read -r f; do
        [ -n "$f" ] || continue
        rm -f -- "${DIR:?}/${f:?}"
    done < "$BACKUP/added.txt"
    for f in "${DIR:?}"/public/assets/*; do
        if [ -f "$f" ]; then rm -f -- "${f:?}"; fi
    done
    tar -xzpf "$BACKUP/files.tar.gz" -C "$DIR" --no-overwrite-dir || return 1
    rmdir -- "$DIR/public/hiyoka" 2>/dev/null || true
}

on_error() {
    local code=$?
    [ "$BASH_SUBSHELL" = 0 ] || exit "$code"
    trap - ERR INT TERM
    [ "$code" != 0 ] || code=130
    if [ "$CHANGING" = 1 ]; then
        CHANGING=0
        warn "ada yang gagal di tengah jalan, balikin file panel..."
        if restore; then
            clear_cache || true
            if [ "$FRESH_BACKUP" = 1 ]; then rm -rf -- "${BACKUP:?}"; fi
            warn "file panel sudah kembali seperti sebelum tema dipasang."
        else warn "gagal balikin otomatis. Backup ada di $BACKUP"; fi
    fi
    exit "$code"
}
cleanup() { if [ -n "$TMP" ]; then rm -rf -- "${TMP:?}"; fi; }
trap on_error ERR INT TERM
trap cleanup EXIT

get_theme() {
    TMP="$(mktemp -d)"; chmod 755 "$TMP"
    local here; here="$(cd "$(dirname "${BASH_SOURCE[0]:-.}")" 2>/dev/null && pwd || true)"
    if [ -n "$here" ] && [ -f "$here/theme/public/assets/manifest.json" ]; then SRC="$here"; return; fi
    command -v curl >/dev/null || die "butuh curl."
    say "Download tema dari github.com/$REPO ($REF)"
    curl -fsSL --retry 3 "https://github.com/$REPO/archive/$REF.tar.gz" -o "$TMP/theme.tar.gz" || die "download gagal."
    mkdir "$TMP/src"; tar -xzf "$TMP/theme.tar.gz" -C "$TMP/src" --strip-components=1
    SRC="$TMP/src"
    [ -f "$SRC/theme/public/assets/manifest.json" ] || die "isi download tidak lengkap."
}

make_backup() {
    if theme_present; then
        [ -f "$BACKUP/files.tar.gz" ] || die "tema sudah ada di panel, tapi backup aslinya tidak ketemu di $BACKUP."
        ok "Pakai backup lama di $BACKUP"
        return
    fi
    say "Backup file asli ke $BACKUP"
    if [ -d "$BACKUP" ]; then mv -- "$BACKUP" "$BACKUP.$(date +%Y%m%d%H%M%S)"; fi
    mkdir -p "$BACKUP"; chmod 700 "$BACKUP_ROOT" "$BACKUP"
    FRESH_BACKUP=1
    local f; : > "$BACKUP/added.txt"; echo public/assets > "$BACKUP/existing.txt"
    while IFS= read -r f; do
        case "$f" in public/assets/*) continue ;; esac
        if [ -e "$DIR/$f" ]; then echo "$f" >> "$BACKUP/existing.txt"; else echo "$f" >> "$BACKUP/added.txt"; fi
    done < "$TMP/files.txt"
    tar -czpf "$BACKUP/files.tar.gz" -C "$DIR" -T "$BACKUP/existing.txt"
    gzip -t "$BACKUP/files.tar.gz"
    panel_php 'echo json_encode($s->get("settings::app:name", null));' > "$BACKUP/name.json"
    panel_version > "$BACKUP/panel-version"
}

do_install() {
    check_panel
    local v; v="$(panel_version)"
    [ "$v" = "$PANEL_VERSION" ] || die "tema ini khusus Pterodactyl $PANEL_VERSION, panel ini versi ${v:-tidak dikenal}."
    get_theme
    ( cd "$SRC/theme" && find . -type f | sed 's|^\./||' | sort ) > "$TMP/files.txt"

    local updating=0; if theme_present; then updating=1; fi
    if [ "$updating" = 0 ]; then
        ( cd "$DIR" && sha256sum --quiet -c "$SRC/original-$PANEL_VERSION.sha256" 2>/dev/null ) | sed 's/: .*//' > "$TMP/modified.txt" || true
        if [ -s "$TMP/modified.txt" ]; then
            warn "$(wc -l < "$TMP/modified.txt") file panel sudah pernah diubah (tema lain, Blueprint, atau addon):"
            head -8 "$TMP/modified.txt" | sed 's/^/      /' >&2
            warn "Perubahan itu bakal ketimpa. Uninstall akan mengembalikannya."
            if [ "$FORCE" = 0 ]; then
                can_ask || die "dibatalkan. Pakai --force kalau memang mau ditimpa."
                confirm "Tetap lanjut?" || die "dibatalkan."
            fi
        fi
        if [ -z "$NAME" ] && can_ask; then read -rp "Nama panel [Hiyoka Panel]: " NAME </dev/tty; fi
        NAME="${NAME:-Hiyoka Panel}"
    fi
    [ "${#NAME}" -le 191 ] || die "nama panel kepanjangan."

    # Siapkan semuanya di folder sementara dulu, baru sentuh panel.
    cp -r "$SRC/theme" "$TMP/stage"
    if [ -n "$LOGO" ]; then
        say "Bikin logo dan favicon"
        if [[ "$LOGO" =~ ^https?:// ]]; then
            curl -fsSL --max-filesize 10485760 --max-time 60 -o "$TMP/logo" -- "$LOGO" || die "logo gagal didownload."
        else
            [ -f "$LOGO" ] || die "file logo tidak ketemu: $LOGO"
            cp -- "$LOGO" "$TMP/logo"
        fi
        php "$SRC/branding.php" "$TMP/logo" "$TMP/stage/public" || die "logo tidak bisa dipakai."
    elif [ "$updating" = 1 ]; then # pertahankan logo yang sudah dipasang
        cp "$DIR"/public/hiyoka/logo* "$TMP/stage/public/hiyoka/"
        cp "$DIR"/public/favicons/*.png "$DIR/public/favicons/favicon.ico" "$TMP/stage/public/favicons/"
        cp "$DIR/public/favicon.ico" "$TMP/stage/public/"
    fi
    if [ -n "$NAME" ]; then
        HIYOKA_NAME="$NAME" php -r '$f=$argv[1]; $j=json_decode(file_get_contents($f),true); $j["name"]=getenv("HIYOKA_NAME"); $j["short_name"]=mb_substr(getenv("HIYOKA_NAME"),0,12); file_put_contents($f,json_encode($j,JSON_PRETTY_PRINT|JSON_UNESCAPED_SLASHES|JSON_UNESCAPED_UNICODE));' "$TMP/stage/public/favicons/manifest.json"
    else cp "$DIR/public/favicons/manifest.json" "$TMP/stage/public/favicons/"; fi
    chmod -R u=rwX,go=rX "$TMP/stage"

    local logo_info="${LOGO:-bawaan}"
    if [ -z "$LOGO" ] && [ "$updating" = 1 ]; then logo_info="(tetap)"; fi
    echo; echo "  Panel : $DIR (Pterodactyl $v)"; echo "  Nama  : ${NAME:-(tetap)}"; echo "  Logo  : $logo_info"; echo
    confirm "Pasang tema Hiyoka $THEME_VERSION?" || die "dibatalkan."

    make_backup
    CHANGING=1
    say "Pasang tema"
    tar -cf - --owner="$WEB_USER" --group="$WEB_GROUP" -C "$TMP/stage" . | tar -xf - -C "$DIR" --no-overwrite-dir --same-owner
    local f
    for f in "$DIR"/public/assets/*.js "$DIR"/public/assets/*.map "$DIR"/public/assets/*.woff2 "$DIR"/public/assets/*.LICENSE.txt; do
        [ -f "$f" ] || continue
        [ -e "$TMP/stage/public/assets/$(basename "$f")" ] || rm -f -- "${f:?}"
    done
    clear_cache
    if [ -n "$NAME" ]; then
        HIYOKA_NAME="$NAME" panel_php '$s->set("settings::app:name", getenv("HIYOKA_NAME"));'
        if [ "$(panel_php 'echo config("pterodactyl.load_environment_only") ? 1 : 0;')" = 1 ]; then
            warn "APP_ENVIRONMENT_ONLY=true di .env, jadi nama panel diambil dari APP_NAME. Ubah ke false supaya nama baru kepakai."
        fi
    fi
    echo "$THEME_VERSION" > "$BACKUP/theme-version"
    CHANGING=0
    ok "Tema Hiyoka $THEME_VERSION terpasang. Buka panel lalu tekan Ctrl+Shift+R."
    warn "Update Pterodactyl akan menimpa tema ini. Tunggu versi tema yang cocok dulu."
}

do_uninstall() {
    check_panel
    theme_present || die "tema Hiyoka tidak terpasang di $DIR."
    [ -f "$BACKUP/files.tar.gz" ] || die "backup tidak ketemu di $BACKUP."
    [ "$(cat "$BACKUP/panel-version")" = "$(panel_version)" ] || die "versi panel sudah beda dari backup."
    gzip -t "$BACKUP/files.tar.gz" || die "backup rusak."
    confirm "Hapus tema Hiyoka dan balikin tampilan sebelumnya?" || die "dibatalkan."
    say "Balikin file asli"
    restore
    HIYOKA_NAME="$(cat "$BACKUP/name.json")" panel_php '$n = json_decode(getenv("HIYOKA_NAME")); $n === null ? $s->forget("settings::app:name") : $s->set("settings::app:name", $n);'
    clear_cache
    mv -- "$BACKUP" "$BACKUP.dilepas-$(date +%Y%m%d%H%M%S)"
    ok "Tema dihapus, tampilan dan nama panel sudah kembali. Tekan Ctrl+Shift+R di browser."
}

do_status() {
    check_panel
    echo "Panel : $DIR (Pterodactyl $(panel_version))"
    if theme_present; then echo "Tema  : Hiyoka $(cat "$BACKUP/theme-version" 2>/dev/null || echo '(versi tidak tercatat)')"
    else echo "Tema  : tidak terpasang"; fi
    if [ -f "$BACKUP/files.tar.gz" ]; then echo "Backup: $BACKUP"; else echo "Backup: tidak ada"; fi
}

if [ -z "$ACTION" ]; then
    can_ask || { usage; exit 1; }
    echo "${Y}Hiyoka Panel $THEME_VERSION${N}"; echo "  1) Pasang atau perbarui"; echo "  2) Hapus tema"; echo "  3) Cek status"
    read -rp "Pilih [1-3]: " a </dev/tty
    case "$a" in 1) ACTION=install ;; 2) ACTION=uninstall ;; 3) ACTION=status ;; *) die "pilihan tidak ada." ;; esac
fi
"do_$ACTION"
