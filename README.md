# Hiyoka Panel

Theme neo-brutalist yang membulat untuk [Pterodactyl Panel](https://pterodactyl.io), warna kuning dan biru. Semua halaman ikut berubah, termasuk admin.

![Dashboard](docs/dashboard.webp)

| Login | Console |
|---|---|
| ![Login](docs/login.webp) | ![Console](docs/console.webp) |
| **File manager** | **Admin** |
| ![File manager](docs/files.webp) | ![Admin](docs/admin.webp) |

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
  1) Install theme
  2) Hapus theme (balik ke Pterodactyl awal)
  0) Keluar
```

Pilih **1**, jawab `y`, lalu tekan **Ctrl+Shift+R** di browser.

- **Memperbarui theme:** jalankan perintah yang sama, pilih **1** lagi.
- **Menghapus theme:** jalankan perintah yang sama, pilih **2**. File asli dan nama panel dikembalikan dari backup di `/var/backups/hiyoka-panel`, jadi jangan hapus folder itu selama theme masih terpasang.

## Buat bot atau skrip

Tanpa menu dan tanpa pertanyaan. Kalau gagal, exit code-nya bukan 0.

```bash
curl -fsSL https://raw.githubusercontent.com/Bayy-Dev/hiyoka-panel/main/install.sh | bash -s -- install --yes
```

Ganti `install` dengan `uninstall` untuk menghapus theme.

| Opsi | Fungsi |
|---|---|
| `--dir PATH` | folder panel, bawaannya `/var/www/pterodactyl` |
| `--yes` | tanpa pertanyaan |
| `--force` | tetap install walau file panel sudah pernah diubah |

## Yang perlu diketahui

- **Jangan langsung update Pterodactyl.** Update menimpa theme. Hapus theme-nya dulu, atau tunggu versi theme yang cocok.
- **Theme lain, Blueprint, atau addon** bisa mengubah file yang sama. Installer akan memberi tahu dan berhenti dulu. Kalau dipaksa dengan `--force`, tampilan addon itu ketimpa.
- Theme ini mengubah tampilan, logo, dan nama panel jadi Hiyoka Panel. Server, user, dan Wings tidak disentuh.

## Ubah sendiri

Folder `theme/` berisi file sumber yang berubah dan hasil build-nya.

1. Download Pterodactyl 1.15.3, lalu salin isi `theme/` ke atasnya.
2. Warna halaman user ada di `tailwind.config.js`, tampilan admin di `public/themes/pterodactyl/css/hiyoka.css`.
3. Jalankan `yarn install`, lalu `yarn build:production`.

## Lisensi

Turunan dari [Pterodactyl Panel](https://github.com/pterodactyl/panel), lisensi MIT, lihat [LICENSE.md](LICENSE.md). Font Rubik memakai [SIL Open Font License](lisensi/Rubik-OFL.txt). Proyek ini tidak berafiliasi dengan Pterodactyl.
