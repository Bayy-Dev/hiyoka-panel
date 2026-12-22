# Hiyoka Panel

Tema neo-brutalist yang membulat untuk [Pterodactyl Panel](https://pterodactyl.io), warna kuning dan biru. Semua halaman ikut berubah, termasuk admin.

![Dashboard](docs/dashboard.webp)

| Login | Console |
|---|---|
| ![Login](docs/login.webp) | ![Console](docs/console.webp) |
| **File manager** | **Admin** |
| ![File manager](docs/files.webp) | ![Admin](docs/admin.webp) |

## Syarat

- Pterodactyl Panel **1.15.3**. Versi lain otomatis ditolak installer.
- Akses root ke VPS panel.
- Tidak perlu Node.js, karena temanya sudah di-build.

## Pasang

```bash
bash <(curl -fsSL https://raw.githubusercontent.com/Bayy-Dev/hiyoka-panel/main/install.sh)
```

Pilih **1**, isi nama panel, lalu jawab `y`. Setelah selesai, tekan **Ctrl+Shift+R** di browser.

Sekalian ganti nama dan logo:

```bash
bash <(curl -fsSL https://raw.githubusercontent.com/Bayy-Dev/hiyoka-panel/main/install.sh) install --name "Nama Panel" --logo /root/logo.png
```

Logo boleh PNG, JPG, atau WebP, dari file atau URL. Paling pas gambar kotak minimal 512 x 512. Favicon dan ikon HP dibuat otomatis dari gambar itu.

## Buat bot atau skrip

Tambahkan `--yes` supaya tidak ada pertanyaan. Kalau gagal, exit code-nya bukan 0.

```bash
curl -fsSL https://raw.githubusercontent.com/Bayy-Dev/hiyoka-panel/main/install.sh | bash -s -- install --yes --name "Nama Panel"
```

## Perbarui tema

Jalankan perintah pasang lagi. Nama dan logo yang sudah dipakai tetap dipertahankan.

## Hapus tema

```bash
bash <(curl -fsSL https://raw.githubusercontent.com/Bayy-Dev/hiyoka-panel/main/install.sh) uninstall
```

File asli dan nama panel dikembalikan dari backup di `/var/backups/hiyoka-panel`. Jangan hapus folder itu selama tema masih terpasang.

## Pilihan

| Opsi | Fungsi |
|---|---|
| `--name "Nama"` | nama panel |
| `--logo FILE\|URL` | logo dan favicon |
| `--dir PATH` | folder panel, bawaannya `/var/www/pterodactyl` |
| `--yes` | tanpa pertanyaan |
| `--force` | tetap pasang walau file panel sudah pernah diubah |

## Yang perlu diketahui

- **Jangan langsung update Pterodactyl.** Update menimpa tema. Hapus temanya dulu, atau tunggu versi tema yang cocok.
- **Tema lain, Blueprint, atau addon** bisa mengubah file yang sama. Installer akan memberi tahu dan berhenti dulu. Kalau dipaksa dengan `--force`, tampilan addon itu ketimpa.
- Tema ini cuma mengubah tampilan dan nama panel. Server, user, dan Wings tidak disentuh.

## Ubah sendiri

Folder `theme/` berisi file sumber yang berubah dan hasil build-nya.

1. Download Pterodactyl 1.15.3, lalu salin isi `theme/` ke atasnya.
2. Warna halaman user ada di `tailwind.config.js`, tampilan admin di `public/themes/pterodactyl/css/hiyoka.css`.
3. Jalankan `yarn install`, lalu `yarn build:production`.

## Lisensi

Turunan dari [Pterodactyl Panel](https://github.com/pterodactyl/panel), lisensi MIT, lihat [LICENSE.md](LICENSE.md). Font Rubik memakai [SIL Open Font License](lisensi/Rubik-OFL.txt). Proyek ini tidak berafiliasi dengan Pterodactyl.
