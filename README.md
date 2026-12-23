# Hiyoka Panel

Kumpulan theme untuk [Pterodactyl Panel](https://pterodactyl.io). Semua halaman ikut berubah, termasuk admin. Pilih gayanya dari satu perintah yang sama.

| V1 (Neo Brutalist) | V2 (Minecraft Style) |
|---|---|
| ![V1](docs/v1/dashboard.webp) | ![V2](docs/v2/dashboard.webp) |
| Kuning dan biru, garis tebal, sudut membulat. | Serba blok: tombol batu dan rumput, latar tanah, bar XP, font pixel. |

## Syarat

- Pterodactyl Panel **1.15.3**. Versi lain otomatis ditolak installer.
- Akses root ke VPS panel.
- Tidak perlu Node.js, karena theme-nya sudah di-build.

## Install

Pastikan panel Pterodactyl sudah jalan, lalu jalankan satu perintah ini sebagai root:

```bash
bash <(curl -fsSL https://raw.githubusercontent.com/Bayy-Dev/hiyoka-panel/main/install.sh)
```

Nanti muncul menu:

```
=======================
MENU THEME HIYOKA PANEL
=======================

1. V1 (Neo Brutalist)
2. V2 (Minecraft Style)
3. Hapus Theme (balik ke Pterodactyl awal)
0. Keluar
```

Pilih nomornya, jawab `y`, lalu tekan **Ctrl+Shift+R** di browser.

- **Ganti atau memperbarui theme:** jalankan perintah yang sama, pilih theme yang dimau. Tidak perlu hapus theme lama dulu.
- **Menghapus theme:** jalankan perintah yang sama, pilih **3**. File asli dan nama panel dikembalikan dari backup di `/var/backups/hiyoka-panel`, jadi jangan hapus folder itu selama theme masih terpasang.

## Tampilan

### V2 (Minecraft Style)

| Login | Console |
|---|---|
| ![Login](docs/v2/login.webp) | ![Console](docs/v2/console.webp) |
| **File manager** | **Admin** |
| ![File manager](docs/v2/files.webp) | ![Admin](docs/v2/admin.webp) |

Di HP:

![Tampilan HP](docs/v2/hp.webp)

### V1 (Neo Brutalist)

| Login | Console |
|---|---|
| ![Login](docs/v1/login.webp) | ![Console](docs/v1/console.webp) |
| **File manager** | **Admin** |
| ![File manager](docs/v1/files.webp) | ![Admin](docs/v1/admin.webp) |

Di HP:

![Tampilan HP](docs/v1/hp.webp)

## Buat bot atau skrip

Tanpa menu dan tanpa pertanyaan. Kalau gagal, exit code-nya bukan 0.

```bash
curl -fsSL https://raw.githubusercontent.com/Bayy-Dev/hiyoka-panel/main/install.sh | bash -s -- install --theme v2 --yes
```

Untuk menghapus theme, ganti bagian belakangnya dengan `uninstall --yes`.

| Opsi | Fungsi |
|---|---|
| `--theme v1` / `--theme v2` | theme yang dipasang. Kalau tidak diisi: theme yang sedang terpasang, atau V1 |
| `--dir PATH` | folder panel, bawaannya `/var/www/pterodactyl` |
| `--yes` | tanpa pertanyaan |
| `--force` | tetap install walau file panel sudah pernah diubah |

## Yang perlu diketahui

- **Jangan langsung update Pterodactyl.** Update menimpa theme. Hapus theme-nya dulu, atau tunggu versi theme yang cocok.
- **Theme lain, Blueprint, atau addon** bisa mengubah file yang sama. Installer akan memberi tahu dan berhenti dulu. Kalau dipaksa dengan `--force`, tampilan addon itu ketimpa.
- Theme ini mengubah tampilan, logo, dan nama panel jadi Hiyoka Panel. Server, user, dan Wings tidak disentuh.

## Ubah sendiri

Folder `themes/v1/files/` dan `themes/v2/files/` berisi file sumber yang berubah dan hasil build-nya.

1. Download Pterodactyl 1.15.3, lalu salin isi salah satu folder itu ke atasnya.
2. Warna halaman user ada di `tailwind.config.js`, tampilan admin di `public/themes/pterodactyl/css/hiyoka.css`.
3. Jalankan `yarn install`, lalu `yarn build:production`.

## Lisensi

Turunan dari [Pterodactyl Panel](https://github.com/pterodactyl/panel), lisensi MIT, lihat [LICENSE.md](LICENSE.md). Font [Rubik](lisensi/Rubik-OFL.txt) (V1) dan [Monocraft](lisensi/Monocraft-OFL.txt) (V2) memakai SIL Open Font License. Semua tekstur di V2 digambar sendiri untuk theme ini.

Proyek ini tidak berafiliasi dengan Pterodactyl, Mojang, atau Microsoft. Minecraft adalah merek dagang Mojang Synergies AB.
